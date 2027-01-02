import { CollectionView } from "@termivault/common/admin-console/models/collections";
import { CollectionWithIdExport } from "@termivault/common/models/export/collection-with-id.export";

import { BaseResponse } from "../../../models/response/base.response";

export class CollectionResponse extends CollectionWithIdExport implements BaseResponse {
  object: string;

  constructor(o: CollectionView, useSharedFoldersTerm = false) {
    super();
    this.object = useSharedFoldersTerm ? "shared-folder" : "collection";
    this.build(o);
  }
}
