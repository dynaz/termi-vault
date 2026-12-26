// Desktop proxy discovery is intentionally disabled until independent
// TermiVault desktop signing and native messaging identity are validated.
export const DESKTOP_PROXY_PATH_ENV = "TERMIVAULT_DESKTOP_PROXY_PATH";

export function getDesktopProxyPaths(
  _platform?: string,
  _homeDir?: string,
  _environment?: NodeJS.ProcessEnv,
): string[] {
  return [];
}

export function resolveDesktopProxyPath(
  _proxyPaths?: string[],
  _override?: string,
  _exists?: (candidate: string) => boolean,
): string {
  throw new Error("TermiVault desktop integration is not configured.");
}
