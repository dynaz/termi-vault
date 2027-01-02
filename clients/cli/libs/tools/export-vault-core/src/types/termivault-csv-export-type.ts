import { CipherRepromptType } from "@termivault/common/vault/enums/cipher-reprompt-type";

export type TermiVaultCsvExportType = {
  type: string;
  name: string;
  notes: string;
  fields: string;
  reprompt: CipherRepromptType;
  // Login props
  login_uri: string[];
  login_username: string;
  login_password: string;
  login_totp: string;
  favorite: number | null;
  archivedDate: string | null;
};

export type TermiVaultCsvIndividualExportType = TermiVaultCsvExportType & {
  folder: string | null;
};

export type TermiVaultCsvOrgExportType = TermiVaultCsvExportType & {
  collections: string[] | null;
};
