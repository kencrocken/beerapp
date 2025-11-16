import { createCookieSessionStorage, redirect } from "@remix-run/node";

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET must be set");
}

export const sessionStorage = createCookieSessionStorage({
  cookie: {
    name: "__session",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secrets: [sessionSecret],
    secure: process.env.NODE_ENV === "production"
  }
});

export const getSession = (request: Request) =>
  sessionStorage.getSession(request.headers.get("Cookie"));

export const commitSession = (session: Awaited<ReturnType<typeof getSession>>) =>
  sessionStorage.commitSession(session);

export const destroySession = (session: Awaited<ReturnType<typeof getSession>>) =>
  sessionStorage.destroySession(session);

export async function getUserId(request: Request) {
  const session = await getSession(request);
  const userId = session.get("userId");
  return typeof userId === "string" ? userId : null;
}

export async function requireUserId(request: Request, redirectTo?: string) {
  const userId = await getUserId(request);
  if (!userId) {
    const url = new URL(request.url);
    const target = redirectTo ?? `${url.pathname}${url.search}`;
    throw redirect(`/login?redirectTo=${encodeURIComponent(target)}`);
  }
  return userId;
}
