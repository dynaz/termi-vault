import { ApiService } from "@termivault/common/abstractions/api.service";
import { PlatformUtilsService } from "@termivault/common/platform/abstractions/platform-utils.service";

import { Response } from "../models/response";
import { CliLicenseType } from "../platform/cli-license-type";

// An independent signed release channel must be verified before updates can be enabled.
export class UpdateCommand {
  constructor(
    _platformUtilsService: PlatformUtilsService,
    _apiService: ApiService,
    _licenseType: CliLicenseType,
    _platform: NodeJS.Platform = process.platform,
    _arch: NodeJS.Architecture = process.arch,
  ) {}
  async run(): Promise<Response> {
    return Response.error("No TermiVault update channel is configured.");
  }
}
