import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";
import { startLogin } from "../lib/auth";
import { useAuthStore } from "../store/use-auth-store";

const loginSearchSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/login")({
  validateSearch: loginSearchSchema,
  beforeLoad: async ({ context }) => {
    await context.auth.getState().ensureSessionLoaded();

    if (context.auth.getState().isAuthenticated) {
      throw redirect({ to: "/profile" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const search = Route.useSearch();
  const status = useAuthStore((state) => state.status);

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="mb-3 text-2xl font-semibold text-gray-900">Sign in</h1>
        <p className="mb-6 text-gray-600">
          Authentication is handled by Keycloak through the Spring gateway.
        </p>

        <button
          type="button"
          onClick={() => startLogin(search.redirect ?? "/profile")}
          className="w-full rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-800"
        >
          Continue with Keycloak
        </button>

        <p className="mt-4 text-sm text-gray-500">Session status: {status}</p>
      </div>
    </div>
  );
}
