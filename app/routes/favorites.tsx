import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { prisma } from "~/utils/prisma.server";
import { requireUserId } from "~/utils/session.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const userId = await requireUserId(request, "/favorites");
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });

  return json({ favorites });
}

export default function FavoritesRoute() {
  const { favorites } = useLoaderData<typeof loader>();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-brand-700">Saved list</p>
          <h1 className="text-3xl font-bold text-gray-900">Your favorites</h1>
          <p className="text-gray-600 mt-2">
            Beer picks you have saved. Use the home page to search and add more.
          </p>
        </div>
        <Link
          to="/"
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
        >
          Continue exploring
        </Link>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
          No favorites yet. Head back to the search page to add some.
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {favorites.map((favorite) => (
            <li key={favorite.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-gray-900">{favorite.beerName}</p>
                  <p className="text-sm text-gray-600">Beer ID: {favorite.beerId}</p>
                </div>
                <span className="text-xs text-gray-500">Saved</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
