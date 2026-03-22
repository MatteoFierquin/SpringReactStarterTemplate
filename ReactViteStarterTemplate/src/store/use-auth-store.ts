import { create } from "zustand";
import { getCurrentUser } from "../api/apiClient";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  roles: string[];
}

interface AuthStore {
  user: AuthUser | null;
  status: "loading" | "authenticated" | "anonymous";
  isAuthenticated: boolean;
  setAuth: (user: AuthUser) => void;
  clearAuth: () => void;
  refreshSession: () => Promise<AuthUser | null>;
  ensureSessionLoaded: () => Promise<void>;
}

let authBootstrapPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  status: "loading",
  isAuthenticated: false,
  setAuth: (user) =>
    set({
      user,
      status: "authenticated",
      isAuthenticated: true,
    }),
  clearAuth: () =>
    set({
      user: null,
      status: "anonymous",
      isAuthenticated: false,
    }),
  refreshSession: async () => {
    try {
      const session = await getCurrentUser();
      if (session.authenticated && session.user) {
        get().setAuth(session.user);
        return session.user;
      }
    } catch {
      // Network or gateway auth failures fall back to anonymous state.
    }

    get().clearAuth();
    return null;
  },
  ensureSessionLoaded: async () => {
    if (get().status !== "loading") {
      return;
    }

    if (!authBootstrapPromise) {
      authBootstrapPromise = get()
        .refreshSession()
        .finally(() => {
          authBootstrapPromise = null;
        })
        .then(() => undefined);
    }

    await authBootstrapPromise;
  },
}));
