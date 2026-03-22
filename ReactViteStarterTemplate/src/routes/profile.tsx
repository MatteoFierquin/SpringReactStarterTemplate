import { createFileRoute, redirect } from "@tanstack/react-router";
import { startLogout } from "../lib/auth";
import { useAuthStore } from "../store/use-auth-store";

export const Route = createFileRoute("/profile")({
  beforeLoad: async ({ context, location }) => {
    await context.auth.getState().ensureSessionLoaded();

    if (!context.auth.getState().isAuthenticated) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.pathname,
        },
      });
    }
  },
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) {
    return null;
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6">
        <div className="flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-900 text-2xl font-semibold text-white">
            {user.username.charAt(0).toUpperCase()}
          </div>

          <h2 className="mb-1 text-xl font-semibold text-gray-900">
            {[user.firstName, user.lastName].filter(Boolean).join(" ") ||
              user.username}
          </h2>
          <p className="mb-1 text-sm text-gray-600">@{user.username}</p>
          <p className="mb-5 text-sm text-gray-600">{user.email}</p>

          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {user.roles.map((role) => (
              <span
                key={role}
                className="inline-flex items-center rounded-full border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700"
              >
                {role}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={startLogout}
            className="w-full rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-800 hover:bg-gray-100"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
