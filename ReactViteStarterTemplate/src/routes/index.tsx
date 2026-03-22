import { createFileRoute, Link } from "@tanstack/react-router";
import { startLogin } from "../lib/auth";
import { useAuthStore } from "../store/use-auth-store";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
      <h1 className="mb-4 text-3xl font-semibold text-gray-900">
        React + Spring starter
      </h1>

      <p className="mb-8 text-gray-600">
        This app includes authentication with Keycloak, registration, and a
        protected profile route.
      </p>

      <div className="flex flex-wrap gap-3">
        {isAuthenticated ? (
          <Link
            to="/profile"
            className="rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-800"
          >
            Open {user?.username ?? "your"} profile
          </Link>
        ) : (
          <>
            <button
              type="button"
              onClick={() => startLogin("/profile")}
              className="rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-800"
            >
              Sign in with Keycloak
            </button>
            <Link
              to="/register"
              className="rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-100"
            >
              Create account
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
