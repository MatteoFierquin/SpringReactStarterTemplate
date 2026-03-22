const REDIRECT_STORAGE_KEY = "starter-template.post-login-redirect";

const gatewayBaseUrl = import.meta.env.VITE_GATEWAY_URL ?? "";

const buildGatewayUrl = (path: string) =>
  gatewayBaseUrl ? new URL(path, gatewayBaseUrl).toString() : path;

export function startLogin(redirectTo?: string) {
  if (redirectTo) {
    window.localStorage.setItem(REDIRECT_STORAGE_KEY, redirectTo);
  }

  window.location.assign(buildGatewayUrl("/oauth2/authorization/keycloak-web"));
}

export function startLogout() {
  window.localStorage.removeItem(REDIRECT_STORAGE_KEY);
  window.location.assign(buildGatewayUrl("/logout"));
}

export function consumePostLoginRedirect() {
  const redirectTo = window.localStorage.getItem(REDIRECT_STORAGE_KEY);

  if (redirectTo) {
    window.localStorage.removeItem(REDIRECT_STORAGE_KEY);
  }

  return redirectTo;
}
