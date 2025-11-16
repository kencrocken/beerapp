import { Form, Link, useNavigation } from "@remix-run/react";
import { useMemo } from "react";

type HeaderProps = {
  userEmail: string | null;
};

export function Header({ userEmail }: HeaderProps) {
  const navigation = useNavigation();
  const isLoggingOut = useMemo(() => navigation.formAction === "/logout", [navigation.formAction]);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg text-brand-700">
            <span className="h-10 w-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-bold">🍺</span>
            Beer Explorer
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-gray-700">
            <Link to="/" className="hover:text-brand-700">Home</Link>
            <Link to="/favorites" className="hover:text-brand-700">Favorites</Link>
            {userEmail ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-gray-600">{userEmail}</span>
                <Form method="post" action="/logout">
                  <button
                    type="submit"
                    className="rounded-md bg-gray-900 text-white px-3 py-1.5 text-sm font-semibold shadow-sm hover:bg-gray-800"
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? "Signing out…" : "Sign out"}
                  </button>
                </Form>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="hover:text-brand-700">Login</Link>
                <Link
                  to="/register"
                  className="rounded-md bg-brand-600 text-white px-3 py-1.5 text-sm font-semibold shadow-sm hover:bg-brand-700"
                >
                  Get started
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
