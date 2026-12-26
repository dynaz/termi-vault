// An unconfigured instance has no hosted service. Never contact this reserved host.
export const UNCONFIGURED_TERMIVAULT_ORIGIN = "https://vault.termivault.invalid";

export function isUnconfiguredTermiVaultUrl(value: string): boolean {
  try {
    const { hostname } = new URL(value);
    return hostname.toLowerCase().replace(/\.$/, "") === "vault.termivault.invalid";
  } catch {
    return false;
  }
}

export function normalizeTermiVaultServer(value: string): string {
  const parsed = new URL(value);
  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, "");
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
  const vendor = /(^|\.)bitwarden(?:-gov)?\.(com|net|eu)$/.test(hostname);
  if (
    (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && loopback)) ||
    parsed.username || parsed.password || parsed.search || parsed.hash ||
    hostname.endsWith(".invalid") || vendor || !hostname
  ) {
    throw new Error("Configure an independent HTTPS server, or an explicit local HTTP server.");
  }
  return parsed.href.replace(/\/$/, "");
}
