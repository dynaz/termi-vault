import { FolderWithIdExport } from "@termivault/common/models/export";
import { FolderView } from "@termivault/common/vault/models/view/folder.view";

import { BaseResponse } from "../../models/response/base.response";

export class FolderResponse extends FolderWithIdExport implements BaseResponse {
  object: string;

  constructor(o: FolderView, useSharedFoldersTerm = false) {
    super();
    this.object = useSharedFoldersTerm ? "my-folder" : "folder";
    this.build(o);
  }
}
