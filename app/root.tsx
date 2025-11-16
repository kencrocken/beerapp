import type { LinksFunction, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Links, LiveReload, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData } from "@remix-run/react";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { getUser } from "~/utils/auth.server";
import tailwindUrl from "./tailwind.css?url";

export const meta: MetaFunction = () => [
  { charset: "utf-8" },
  { name: "viewport", content: "width=device-width,initial-scale=1" },
  { title: "Beer Explorer" },
  {
    name: "description",
    content: "Search, favorite, and curate beers with a modern Remix + Prisma stack."
  }
];

export const links: LinksFunction = () => [{ rel: "stylesheet", href: tailwindUrl }];

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await getUser(request);
  return { user };
}

export default function App() {
  const { user } = useLoaderData<typeof loader>();

  return (
    <html lang="en" className="h-full">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50">
        <Header userEmail={user?.email ?? null} />
        <main className="flex-1">
          <Outlet context={{ user }} />
        </main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
