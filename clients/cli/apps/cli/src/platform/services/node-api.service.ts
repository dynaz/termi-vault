// FIXME: Update this file to be type safe and remove this and next line
// @ts-strict-ignore
import * as FormData from "form-data";
import * as fe from "node-fetch";
import { firstValueFrom } from "rxjs";

import { AccountService } from "@termivault/common/auth/abstractions/account.service";
import { TokenService } from "@termivault/common/auth/abstractions/token.service";
import { LogoutReason } from "@termivault/common/auth/logout";
import { VaultTimeoutSettingsService } from "@termivault/common/key-management/vault-timeout";
import { AppIdService } from "@termivault/common/platform/abstractions/app-id.service";
import { EnvironmentService } from "@termivault/common/platform/abstractions/environment.service";
import { LogService } from "@termivault/common/platform/abstractions/log.service";
import { PlatformUtilsService } from "@termivault/common/platform/abstractions/platform-utils.service";
import { ApiService } from "@termivault/common/services/api.service";
import { normalizeTermiVaultServer } from "@termivault/common/platform/misc/termivault-server";

(global as any).fetch = fe.default;
(global as any).Request = fe.Request;
(global as any).Response = fe.Response;
(global as any).Headers = fe.Headers;
(global as any).FormData = FormData;

export class NodeApiService extends ApiService {
  constructor(
    tokenService: TokenService,
    platformUtilsService: PlatformUtilsService,
    private readonly termivaultEnvironmentService: EnvironmentService,
    appIdService: AppIdService,
    refreshAccessTokenErrorCallback: () => Promise<void>,
    logService: LogService,
    logoutCallback: (logoutReason: LogoutReason) => Promise<void>,
    vaultTimeoutSettingsService: VaultTimeoutSettingsService,
    accountService: AccountService,
    customUserAgent: string = null,
  ) {
    super(
      tokenService,
      platformUtilsService,
      termivaultEnvironmentService,
      appIdService,
      refreshAccessTokenErrorCallback,
      logService,
      logoutCallback,
      vaultTimeoutSettingsService,
      accountService,
      { createRequest: (url, request) => new Request(url, request) },
      customUserAgent,
    );
  }

  async nativeFetch(request: Request): Promise<Response> {
    const origin = new URL(request.url).origin;
    normalizeTermiVaultServer(origin);
    const environment = await firstValueFrom(this.termivaultEnvironmentService.environment$);
    const permitted = [
      environment.getUrls().base, environment.getApiUrl(), environment.getIdentityUrl(),
      environment.getWebVaultUrl(), environment.getIconsUrl(), environment.getNotificationsUrl(),
      environment.getEventsUrl(), environment.getKeyConnectorUrl(), environment.getScimUrl(),
      environment.getSendUrl(),
    ].filter(Boolean).map((url) => new URL(url).origin);
    if (!permitted.includes(origin)) {
      throw new Error("The requested destination is not configured for this TermiVault server.");
    }
    const proxy = process.env.http_proxy || process.env.https_proxy;
    if (proxy) {
      const { HttpsProxyAgent } = await import("https-proxy-agent");
      (request as any).agent = new HttpsProxyAgent(proxy);
    }
    return fetch(request, { redirect: "error" });
  }

  /** XMLHttpRequest is not supported in Node.js, fallback to fetch */
  override nativeXMLHttpRequest(
    request: Request,
    _onProgress: (percentage: number) => void,
  ): Promise<Response> {
    return this.nativeFetch(request);
  }
}
