import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { startLogin } from "../lib/auth";
import { useAuthStore } from "../store/use-auth-store";

type RouterContext = {
  auth: typeof useAuthStore;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => <RootLayout />,
});

function RootLayout() {
  const { status } = useAuthStore();

  return (
    <div className="min-h-screen">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="text-lg font-semibold text-gray-900">Starter App</div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 [&.active]:text-gray-900"
            >
              Home
            </Link>

            {status === "authenticated" ? (
              <Link
                to="/profile"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 [&.active]:text-gray-900"
              >
                Profile
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 [&.active]:text-gray-900"
                >
                  Register
                </Link>
                <button
                  type="button"
                  onClick={() => startLogin(window.location.pathname)}
                  className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col px-4 py-8">
        <Outlet />
      </main>

      <TanStackRouterDevtools position="bottom-right" />
    </div>
  );
}
