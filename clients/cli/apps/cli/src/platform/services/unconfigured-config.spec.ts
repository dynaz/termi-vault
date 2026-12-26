import { mock } from "jest-mock-extended";
import { BehaviorSubject, firstValueFrom, of, timeout } from "rxjs";

import { AuthService } from "@bitwarden/common/auth/abstractions/auth.service";
import { AuthenticationStatus } from "@bitwarden/common/auth/enums/authentication-status";
import { ConfigApiServiceAbstraction } from "@bitwarden/common/platform/abstractions/config/config-api.service.abstraction";
import { Environment, EnvironmentService } from "@bitwarden/common/platform/abstractions/environment.service";
import { LogService } from "@bitwarden/common/platform/abstractions/log.service";
import { SdkService } from "@bitwarden/common/platform/abstractions/sdk/sdk.service";
import { DefaultConfigService, GLOBAL_SERVER_CONFIGURATIONS, USER_SERVER_CONFIG } from "@bitwarden/common/platform/services/config/default-config.service";
import { FakeStateProvider, mockAccountServiceWith } from "@bitwarden/common/spec";
import { UserId } from "@bitwarden/common/types/guid";

describe("unconfigured TermiVault configuration stream", () => {
  const userId = "synthetic-test-user" as UserId;

  it.each([null, userId])("emits the first local fallback without hosted access: user %s", async (activeUserId) => {
    const accountService = mockAccountServiceWith(userId);
    await accountService.switchAccount(activeUserId);
    const stateProvider = new FakeStateProvider(accountService);
    stateProvider.global.getFake(GLOBAL_SERVER_CONFIGURATIONS).stateSubject.next({});
    stateProvider.singleUser.getFake(userId, USER_SERVER_CONFIG).nextState(null);
    const environment = mock<Environment>({
      getApiUrl: () => "https://vault.termivault.invalid/api",
      isCloud: () => false,
    });
    const environment$ = new BehaviorSubject(environment);
    const environmentService = mock<EnvironmentService>();
    environmentService.getEnvironment$.mockReturnValue(environment$);
    environmentService.globalEnvironment$ = environment$;
    const api = mock<ConfigApiServiceAbstraction>();
    const auth = mock<AuthService>({ authStatusFor$: () => of(AuthenticationStatus.Unlocked) });
    const service = new DefaultConfigService(
      api, environmentService, mock<LogService>(), stateProvider, auth, mock<SdkService>(),
    );

    await expect(firstValueFrom(service.serverConfig$.pipe(timeout({ first: 1000 })))).resolves.toBeNull();
    expect(api.get).not.toHaveBeenCalled();
    environment$.complete();
  });
});
