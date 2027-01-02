import { firstValueFrom } from "rxjs";

import { AccountService } from "@termivault/common/auth/abstractions/account.service";
import { getUserId } from "@termivault/common/auth/services/account.service";
import { LockService, LockSource } from "@termivault/unlock";

import { Response } from "../../models/response";
import { MessageResponse } from "../../models/response/message.response";

export class LockCommand {
  constructor(
    private lockService: LockService,
    private accountService: AccountService,
  ) {}

  async run() {
    const activeUserId = await firstValueFrom(getUserId(this.accountService.activeAccount$));
    await this.lockService.lock(activeUserId, LockSource.Manual);
    delete process.env.TV_SESSION;
    const res = new MessageResponse("Your vault is locked.", null);
    return Response.success(res);
  }
}
