import { mock } from "jest-mock-extended";

import { ApiService } from "@termivault/common/abstractions/api.service";
import { PlatformUtilsService } from "@termivault/common/platform/abstractions/platform-utils.service";

import { CliLicenseType } from "../platform/cli-license-type";
import { UpdateCommand } from "./update.command";

describe("TermiVault update command", () => {
  it("does not contact an unconfigured release channel", async () => {
    const api = mock<ApiService>();
    const result = await new UpdateCommand(mock<PlatformUtilsService>(), api, CliLicenseType.Oss).run();
    expect(result.success).toBe(false);
    expect(api.nativeFetch).not.toHaveBeenCalled();
  });
});
