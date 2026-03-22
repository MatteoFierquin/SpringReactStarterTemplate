import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import "./lib/i18n";
import { consumePostLoginRedirect } from "./lib/auth";
import { useAuthStore } from "./store/use-auth-store";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const initAuth = async () => {
      const user = await useAuthStore.getState().refreshSession();

      if (!user) {
        return;
      }

      const pendingRedirect = consumePostLoginRedirect();
      if (
        pendingRedirect &&
        pendingRedirect !== window.location.pathname &&
        pendingRedirect.startsWith("/")
      ) {
        window.location.replace(pendingRedirect);
      }
    };

    void initAuth();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
