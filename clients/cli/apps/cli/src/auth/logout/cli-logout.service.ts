import { AccountService } from "@termivault/common/auth/abstractions/account.service";
import { AuthService } from "@termivault/common/auth/abstractions/auth.service";
import { TokenService } from "@termivault/common/auth/abstractions/token.service";
import { LogoutReason, LogoutService, NewActiveUser } from "@termivault/common/auth/logout";
import { EventUploadService } from "@termivault/common/dirt/event-logs";
import { SdkService } from "@termivault/common/platform/abstractions/sdk/sdk.service";
import { UserId } from "@termivault/common/types/guid";
import { CipherService } from "@termivault/common/vault/abstractions/cipher.service";
import { InternalFolderService } from "@termivault/common/vault/abstractions/folder/folder.service.abstraction";
import { KeyService } from "@termivault/key-management";
import { LogService } from "@termivault/logging";
import { StateEventRunnerService, StateService } from "@termivault/state";

/**
 * Clears the user's session in-process.
 */
export class CliLogoutService implements LogoutService {
  constructor(
    private authService: AuthService,
    private accountService: AccountService,
    private eventUploadService: EventUploadService,
    private keyService: KeyService,
    private cipherService: CipherService,
    private folderService: InternalFolderService,
    private stateEventRunnerService: StateEventRunnerService,
    private stateService: StateService,
    private tokenService: TokenService,
    private logService: LogService,
    private sdkService: SdkService,
  ) {}

  async logout(userId: UserId, logoutReason: LogoutReason): Promise<NewActiveUser | undefined> {
    this.logService.info("Logging out user %s for reason: %s", userId, logoutReason);

    // Dispose the SDK client before clearing the user's keys and state, so nothing that
    // reacts to the logout can still use it.
    this.sdkService.logout(userId);

    this.authService.logOut(() => {
      /* Do nothing */
    });
    await Promise.all([
      this.eventUploadService.uploadEvents(userId),
      this.keyService.clearKeys(userId),
      this.cipherService.clear(userId),
      this.folderService.clear(userId),
    ]);

    await this.stateEventRunnerService.handleEvent("logout", userId);

    await this.stateService.clean({ userId });
    await this.tokenService.clearTokens(userId);
    await this.accountService.clean(userId);
    await this.accountService.switchAccount(null);
    delete process.env.TV_SESSION;

    return undefined;
  }
}
