import { mock } from "jest-mock-extended";
import { BehaviorSubject, firstValueFrom, of, timeout } from "rxjs";

import { AuthService } from "@termivault/common/auth/abstractions/auth.service";
import { AuthenticationStatus } from "@termivault/common/auth/enums/authentication-status";
import { ConfigApiServiceAbstraction } from "@termivault/common/platform/abstractions/config/config-api.service.abstraction";
import { Environment, EnvironmentService } from "@termivault/common/platform/abstractions/environment.service";
import { LogService } from "@termivault/common/platform/abstractions/log.service";
import { SdkService } from "@termivault/common/platform/abstractions/sdk/sdk.service";
import { DefaultConfigService, GLOBAL_SERVER_CONFIGURATIONS, USER_SERVER_CONFIG } from "@termivault/common/platform/services/config/default-config.service";
import { FakeStateProvider, mockAccountServiceWith } from "@termivault/common/spec";
import { UserId } from "@termivault/common/types/guid";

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
