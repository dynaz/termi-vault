import {
  CipherWithIdExport,
  CollectionWithIdExport,
  FolderWithIdExport,
} from "@termivault/common/models/export";

// Base
export type TermiVaultJsonExport = TermiVaultUnEncryptedJsonExport | TermiVaultEncryptedJsonExport;

// Decrypted
export type TermiVaultUnEncryptedJsonExport =
  TermiVaultUnEncryptedIndividualJsonExport | TermiVaultUnEncryptedOrgJsonExport;

export type TermiVaultUnEncryptedIndividualJsonExport = {
  encrypted: false;
  items: CipherWithIdExport[];
  folders: FolderWithIdExport[];
};

export type TermiVaultUnEncryptedOrgJsonExport = {
  encrypted: false;
  items: CipherWithIdExport[];
  collections: CollectionWithIdExport[];
};

// Account-encrypted
export type TermiVaultEncryptedJsonExport =
  TermiVaultEncryptedIndividualJsonExport | TermiVaultEncryptedOrgJsonExport;

export type TermiVaultEncryptedIndividualJsonExport = {
  encrypted: true;
  encKeyValidation_DO_NOT_EDIT: string;
  items: CipherWithIdExport[];
  folders: FolderWithIdExport[];
};

export type TermiVaultEncryptedOrgJsonExport = {
  encrypted: true;
  encKeyValidation_DO_NOT_EDIT: string;
  items: CipherWithIdExport[];
  collections: CollectionWithIdExport[];
};

// Password-protected
export type TermiVaultPasswordProtectedFileFormat = {
  encrypted: true;
  passwordProtected: true;
  salt: string;
  kdfIterations: number;
  kdfMemory?: number;
  kdfParallelism?: number;
  kdfType: number;
  encKeyValidation_DO_NOT_EDIT: string;
  data: string;
};

// Unencrypted type guards
export function isUnencrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultUnEncryptedJsonExport {
  return data != null && (data as { encrypted?: unknown }).encrypted !== true;
}

export function isIndividualUnEncrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultUnEncryptedIndividualJsonExport {
  return isUnencrypted(data) && (data as { folders?: unknown }).folders != null;
}

export function isOrgUnEncrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultUnEncryptedOrgJsonExport {
  return isUnencrypted(data) && (data as { collections?: unknown }).collections != null;
}

// Encrypted type guards
export function isEncrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultEncryptedJsonExport {
  return data != null && (data as { encrypted?: unknown }).encrypted === true;
}
export function isPasswordProtected(
  data: TermiVaultPasswordProtectedFileFormat | TermiVaultJsonExport | null | undefined,
): data is TermiVaultPasswordProtectedFileFormat {
  return (
    data != null &&
    (data as { encrypted?: unknown }).encrypted === true &&
    (data as { passwordProtected?: unknown }).passwordProtected === true
  );
}

export function isIndividualEncrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultEncryptedIndividualJsonExport {
  return isEncrypted(data) && (data as { folders?: unknown }).folders != null;
}

export function isOrgEncrypted(
  data: TermiVaultJsonExport | null | undefined,
): data is TermiVaultEncryptedOrgJsonExport {
  return isEncrypted(data) && (data as { collections?: unknown }).collections != null;
}
