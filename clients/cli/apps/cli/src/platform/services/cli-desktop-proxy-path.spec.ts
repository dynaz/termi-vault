import { getDesktopProxyPaths, resolveDesktopProxyPath } from "./cli-desktop-proxy-path";

describe("TermiVault desktop isolation", () => {
  it("never discovers an upstream installed desktop proxy", () => {
    expect(getDesktopProxyPaths("win32", "/home/test", {})).toEqual([]);
    expect(getDesktopProxyPaths("darwin", "/home/test", {})).toEqual([]);
    expect(getDesktopProxyPaths("linux", "/home/test", {})).toEqual([]);
  });
  it("rejects even an explicitly supplied proxy until separate validation", () => {
    const exists = jest.fn().mockReturnValue(true);
    expect(() => resolveDesktopProxyPath(["/test/proxy"], "/test/proxy", exists)).toThrow();
    expect(exists).not.toHaveBeenCalled();
  });
});
