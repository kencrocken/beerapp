import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import {
  Link,
  useFetcher,
  useLoaderData,
  useNavigation,
  useOutletContext,
  useSearchParams,
  useSubmit
} from "@remix-run/react";
import { useMemo } from "react";
import { BeerList } from "~/components/BeerList";
import { SearchBar } from "~/components/SearchBar";
import { sampleBeers } from "~/utils/sample-beers";
import { prisma } from "~/utils/prisma.server";
import { getUserId, requireUserId } from "~/utils/session.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim().toLowerCase() ?? "";

  const beers = sampleBeers.filter((beer) => {
    if (!query) return true;
    return (
      beer.name.toLowerCase().includes(query) ||
      beer.brewery.toLowerCase().includes(query) ||
      beer.style.toLowerCase().includes(query)
    );
  });

  const userId = await getUserId(request);
  let favoriteIds: string[] = [];
  if (userId) {
    favoriteIds = (
      await prisma.favorite.findMany({
        where: { userId },
        select: { beerId: true }
      })
    ).map((f) => f.beerId);
  }

  return json({ beers, query, favorites: favoriteIds });
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "toggle-favorite") {
    const beerId = formData.get("beerId");
    const beerName = formData.get("beerName");
    if (typeof beerId !== "string" || typeof beerName !== "string") {
      return json({ error: "Invalid payload" }, { status: 400 });
    }

    const userId = await requireUserId(request, "/");
    const existing = await prisma.favorite.findFirst({ where: { beerId, userId } });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      return json({ favorite: false });
    }

    await prisma.favorite.create({ data: { beerId, beerName, userId } });
    return json({ favorite: true });
  }

  return json({ error: "Unsupported action" }, { status: 400 });
}

type RootContext = { user: { id: string; email: string } | null };

export default function IndexRoute() {
  const { beers, query, favorites } = useLoaderData<typeof loader>();
  const { user } = useOutletContext<RootContext>();
  const submit = useSubmit();
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const toggleFavoriteFetcher = useFetcher<typeof action>();

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
  const isSearching = navigation.state === "loading";

  const handleSearch = ({ query: nextQuery }: { query: string }) => {
    const params = new URLSearchParams(searchParams);
    params.set("q", nextQuery.trim());
    submit(params);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white shadow-md">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide">Remix + Prisma</p>
          <h1 className="text-3xl font-bold">Discover your next favorite beer</h1>
          <p className="max-w-2xl text-sm text-brand-100">
            Use the search bar to explore styles and breweries, then favorite the standouts to build your
            personal list.
          </p>
        </div>
      </section>

      <SearchBar defaultQuery={query} onSubmit={handleSearch} isSubmitting={isSearching} />

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-900">Search results</h2>
        <Link to="/favorites" className="text-sm font-medium text-brand-700 hover:text-brand-800">
          View favorites
        </Link>
      </div>

      <BeerList
        beers={beers}
        favorites={favoriteSet}
        onToggleFavorite={(beer) => {
          if (!user) {
            window.location.href = `/login?redirectTo=${encodeURIComponent("/")}`;
            return;
          }

          toggleFavoriteFetcher.submit(
            { intent: "toggle-favorite", beerId: beer.id, beerName: beer.name },
            { method: "post" }
          );
        }}
      />

      {!user ? (
        <p className="text-sm text-gray-600">
          Login to save favorites across sessions.
        </p>
      ) : null}

      {toggleFavoriteFetcher.data?.error ? (
        <p className="text-sm text-red-600">{toggleFavoriteFetcher.data.error}</p>
      ) : null}
    </div>
  );
}
