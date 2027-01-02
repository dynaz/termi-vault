/* tslint:disable */
/* eslint-disable */
/**
 * The `ReadableStreamType` enum.
 *
 * *This API requires the following crate features to be activated: `ReadableStreamType`*
 */

export type ReadableStreamType = "bytes";

import { Tagged } from "type-fest";

/**
 * A string that **MUST** be a valid UUID.
 *
 * Never create or cast to this type directly, use the `uuid<T>()` function instead.
 */
export type Uuid = unknown;

/**
 * RFC3339 compliant date-time string.
 * @typeParam T - Not used in JavaScript.
 */
export type DateTime<T = unknown> = string;

/**
 * ISO 8601 compliant date string (yyyy-mm-dd).
 */
export type NaiveDate = string;

/**
 * UTC date-time string. Not used in JavaScript.
 */
export type Utc = unknown;

/**
 * An integer that is known not to equal zero.
 */
export type NonZeroU32 = number;

export interface AcceptInviteLinkError extends Error {
  name: "AcceptInviteLinkError";
  variant:
    | "Invite"
    | "AccountRecovery"
    | "OrganizationSharedKey"
    | "Api"
    | "Crypto"
    | "MissingField"
    | "ParseFailure"
    | "RecoveryKeyMismatch"
    | "LinkNotFound"
    | "InviteLinkNotAvailable"
    | "InviteLinkConfirmationNotSupported"
    | "EmailNotVerified"
    | "EmailDomainNotAllowed"
    | "ProviderUsersCannotJoin"
    | "OrganizationAccessRevoked"
    | "AlreadyOrganizationMember"
    | "OrganizationHasNoAvailableSeats"
    | "SeatAddFailed"
    | "ResetPasswordKeyRequired"
    | "MemberOfAnotherOrganization"
    | "SingleOrganizationPolicy"
    | "AutoConfirmPolicyViolationOtherOrg"
    | "AutoConfirmPolicyViolationTargetOrg"
    | "TwoFactorRequiredForMembership"
    | "OnlyOneFreeOrganizationAdminAllowed"
    | "Unknown";
}

export function isAcceptInviteLinkError(error: any): error is AcceptInviteLinkError;

export interface AccessSendError extends Error {
  name: "AccessSendError";
  variant: "NotFound" | "Api" | "Parse";
}

export function isAccessSendError(error: any): error is AccessSendError;

export interface AccountCryptographyInitializationError extends Error {
  name: "AccountCryptographyInitializationError";
  variant: "WrongUserKeyType" | "WrongUserKey" | "CorruptData" | "TamperedData" | "GenericCrypto";
}

export function isAccountCryptographyInitializationError(
  error: any,
): error is AccountCryptographyInitializationError;

export interface AccountRecoveryV2UpgradeError extends Error {
  name: "AccountRecoveryV2UpgradeError";
  variant:
    | "Api"
    | "MissingField"
    | "MalformedContinuationToken"
    | "OrganizationKeyMissing"
    | "OrganizationPrivateKeyUnwrapFailed"
    | "OrganizationPrivateKeyStoreFailed"
    | "OrganizationPrivateKeyNotInKeyStore";
}

export function isAccountRecoveryV2UpgradeError(error: any): error is AccountRecoveryV2UpgradeError;

export interface AcquireCookieError extends Error {
  name: "AcquireCookieError";
  variant:
    | "Cancelled"
    | "UnsupportedConfiguration"
    | "CookieNameMismatch"
    | "RepositoryGet"
    | "RepositorySave";
}

export function isAcquireCookieError(error: any): error is AcquireCookieError;

export interface AlreadyRunningError extends Error {
  name: "AlreadyRunningError";
}

export function isAlreadyRunningError(error: any): error is AlreadyRunningError;

export interface BroadcastError extends Error {
  name: "BroadcastError";
  variant: "Unsupported" | "DelegationUnsupported" | "OutOfScope" | "Serialization";
}

export function isBroadcastError(error: any): error is BroadcastError;

export interface BulkUpdateCollectionsCipherError extends Error {
  name: "BulkUpdateCollectionsCipherError";
  variant: "Api" | "Repository";
}

export function isBulkUpdateCollectionsCipherError(
  error: any,
): error is BulkUpdateCollectionsCipherError;

export interface CallError extends Error {
  name: "CallError";
}

export function isCallError(error: any): error is CallError;

export interface ChangeKdfError extends Error {
  name: "ChangeKdfError";
  variant: "MasterPassword" | "MissingMasterPasswordUnlockData" | "NotAuthenticated" | "Api";
}

export function isChangeKdfError(error: any): error is ChangeKdfError;

export interface ChangeLoginPasswordError extends Error {
  name: "ChangeLoginPasswordError";
  variant: "PartialCipher" | "NotLogin" | "Crypto";
}

export function isChangeLoginPasswordError(error: any): error is ChangeLoginPasswordError;

export interface ChannelError extends Error {
  name: "ChannelError";
}

export function isChannelError(error: any): error is ChannelError;

export interface CipherAdminGetAttachmentDownloadUrlError extends Error {
  name: "CipherAdminGetAttachmentDownloadUrlError";
  variant: "Api" | "MissingField" | "NotFound";
}

export function isCipherAdminGetAttachmentDownloadUrlError(
  error: any,
): error is CipherAdminGetAttachmentDownloadUrlError;

export interface CipherCreateAttachmentError extends Error {
  name: "CipherCreateAttachmentError";
  variant: "Api" | "Repository" | "MissingField" | "VaultParse" | "UnsupportedFileUploadType";
}

export function isCipherCreateAttachmentError(error: any): error is CipherCreateAttachmentError;

export interface CipherDeleteAttachmentError extends Error {
  name: "CipherDeleteAttachmentError";
  variant: "Api" | "Repository" | "MissingField" | "VaultParse";
}

export function isCipherDeleteAttachmentError(error: any): error is CipherDeleteAttachmentError;

export interface CipherError extends Error {
  name: "CipherError";
  variant:
    | "MissingField"
    | "Crypto"
    | "Decrypt"
    | "Encrypt"
    | "AttachmentsWithoutKeys"
    | "OrganizationAlreadySet"
    | "Repository"
    | "Chrono"
    | "SerdeJson"
    | "Api";
}

export function isCipherError(error: any): error is CipherError;

export interface CipherGetAttachmentDownloadUrlError extends Error {
  name: "CipherGetAttachmentDownloadUrlError";
  variant: "Api" | "Repository" | "MissingField" | "NotFound" | "InvalidEmergencyAccessId";
}

export function isCipherGetAttachmentDownloadUrlError(
  error: any,
): error is CipherGetAttachmentDownloadUrlError;

export interface CipherRenewFileUploadUrlError extends Error {
  name: "CipherRenewFileUploadUrlError";
  variant: "Api" | "MissingField";
}

export function isCipherRenewFileUploadUrlError(error: any): error is CipherRenewFileUploadUrlError;

export interface CipherRiskError extends Error {
  name: "CipherRiskError";
  variant: "Reqwest";
}

export function isCipherRiskError(error: any): error is CipherRiskError;

export interface CipherUpgradeAttachmentError extends Error {
  name: "CipherUpgradeAttachmentError";
  variant:
    | "Api"
    | "Repository"
    | "MissingField"
    | "VaultParse"
    | "Decrypt"
    | "Encrypt"
    | "Cipher"
    | "GetDownloadUrl"
    | "CreateAttachment"
    | "DeleteAttachment"
    | "Crypto"
    | "Io"
    | "NotFound"
    | "AlreadyUpgraded"
    | "Download"
    | "Upload";
}

export function isCipherUpgradeAttachmentError(error: any): error is CipherUpgradeAttachmentError;

export interface CollectionDecryptError extends Error {
  name: "CollectionDecryptError";
  variant: "Crypto";
}

export function isCollectionDecryptError(error: any): error is CollectionDecryptError;

export interface CollectionEncryptError extends Error {
  name: "CollectionEncryptError";
  variant: "Crypto";
}

export function isCollectionEncryptError(error: any): error is CollectionEncryptError;

export interface CreateAttachmentAdminError extends Error {
  name: "CreateAttachmentAdminError";
  variant: "Api" | "MissingField" | "VaultParse" | "UnsupportedFileUploadType";
}

export function isCreateAttachmentAdminError(error: any): error is CreateAttachmentAdminError;

export interface CreateCipherAdminError extends Error {
  name: "CreateCipherAdminError";
  variant: "Crypto" | "Api" | "VaultParse" | "MissingField" | "NotAuthenticated";
}

export function isCreateCipherAdminError(error: any): error is CreateCipherAdminError;

export interface CreateCipherError extends Error {
  name: "CreateCipherError";
  variant: "Crypto" | "Api" | "VaultParse" | "MissingField" | "NotAuthenticated" | "Repository";
}

export function isCreateCipherError(error: any): error is CreateCipherError;

export interface CreateFileSendError extends Error {
  name: "CreateFileSendError";
  variant: "Api" | "Crypto" | "EmptyEmailList" | "MissingField" | "Repository" | "SendParse";
}

export function isCreateFileSendError(error: any): error is CreateFileSendError;

export interface CreateFolderError extends Error {
  name: "CreateFolderError";
  variant: "Crypto" | "Api" | "VaultParse" | "MissingField" | "Repository";
}

export function isCreateFolderError(error: any): error is CreateFolderError;

export interface CreateSendError extends Error {
  name: "CreateSendError";
  variant: "Api" | "Crypto" | "EmptyEmailList" | "MissingField" | "Repository" | "SendParse";
}

export function isCreateSendError(error: any): error is CreateSendError;

export interface CryptoClientError extends Error {
  name: "CryptoClientError";
  variant:
    | "NotAuthenticated"
    | "Crypto"
    | "InvalidKdfSettings"
    | "PasswordProtectedKeyEnvelope"
    | "InvalidPrfInput"
    | "InvalidUpgradeToken"
    | "UpgradeTokenRequired"
    | "InvalidKeyType";
}

export function isCryptoClientError(error: any): error is CryptoClientError;

export interface CryptoError extends Error {
  name: "CryptoError";
  variant:
    | "Decrypt"
    | "InvalidKey"
    | "KeyDecrypt"
    | "InvalidKeyLen"
    | "InvalidUtf8String"
    | "MissingKey"
    | "MissingField"
    | "MissingKeyId"
    | "KeyOperationNotSupported"
    | "EncryptRestrictedView"
    | "RestrictedCipherRequiresOrganization"
    | "ReadOnlyKeyStore"
    | "InvalidKeyStoreOperation"
    | "InsufficientKdfParameters"
    | "EncString"
    | "UnparseableEncString"
    | "Rsa"
    | "Fingerprint"
    | "Argon"
    | "ZeroNumber"
    | "OperationNotSupported"
    | "WrongKeyType"
    | "WrongCoseKeyId"
    | "InvalidNonceLength"
    | "InvalidPadding"
    | "Signature"
    | "Encoding";
}

export function isCryptoError(error: any): error is CryptoError;

export interface DatabaseError extends Error {
  name: "DatabaseError";
  variant:
    | "UnsupportedConfiguration"
    | "ThreadBoundRunner"
    | "Serialization"
    | "JS"
    | "Internal"
    | "Closed";
}

export function isDatabaseError(error: any): error is DatabaseError;

export interface DecryptError extends Error {
  name: "DecryptError";
  variant: "Crypto";
}

export function isDecryptError(error: any): error is DecryptError;

export interface DecryptFileError extends Error {
  name: "DecryptFileError";
  variant: "Decrypt" | "Io";
}

export function isDecryptFileError(error: any): error is DecryptFileError;

export interface DecryptListError extends Error {
  name: "DecryptListError";
  variant: "Crypto" | "InvalidInput";
}

export function isDecryptListError(error: any): error is DecryptListError;

export interface DeleteAttachmentAdminError extends Error {
  name: "DeleteAttachmentAdminError";
  variant: "Api" | "MissingField" | "VaultParse";
}

export function isDeleteAttachmentAdminError(error: any): error is DeleteAttachmentAdminError;

export interface DeleteCipherAdminError extends Error {
  name: "DeleteCipherAdminError";
  variant: "Api";
}

export function isDeleteCipherAdminError(error: any): error is DeleteCipherAdminError;

export interface DeleteCipherError extends Error {
  name: "DeleteCipherError";
  variant: "Api" | "Repository";
}

export function isDeleteCipherError(error: any): error is DeleteCipherError;

export interface DeleteSendError extends Error {
  name: "DeleteSendError";
  variant: "Api" | "Repository" | "State";
}

export function isDeleteSendError(error: any): error is DeleteSendError;

export interface DeriveKeyConnectorError extends Error {
  name: "DeriveKeyConnectorError";
  variant: "WrongPassword" | "Crypto";
}

export function isDeriveKeyConnectorError(error: any): error is DeriveKeyConnectorError;

export interface DeserializeError extends Error {
  name: "DeserializeError";
}

export function isDeserializeError(error: any): error is DeserializeError;

export interface EditCipherAdminError extends Error {
  name: "EditCipherAdminError";
  variant:
    | "ItemNotFound"
    | "Crypto"
    | "Api"
    | "VaultParse"
    | "MissingField"
    | "NotAuthenticated"
    | "Repository"
    | "Uuid"
    | "Decrypt"
    | "PartialOriginal";
}

export function isEditCipherAdminError(error: any): error is EditCipherAdminError;

export interface EditCipherError extends Error {
  name: "EditCipherError";
  variant:
    | "ItemNotFound"
    | "Crypto"
    | "Api"
    | "VaultParse"
    | "MissingField"
    | "NotAuthenticated"
    | "Repository"
    | "Uuid"
    | "GatedCipher"
    | "PartialOriginal";
}

export function isEditCipherError(error: any): error is EditCipherError;

export interface EditFolderError extends Error {
  name: "EditFolderError";
  variant:
    "ItemNotFound" | "Crypto" | "Api" | "VaultParse" | "MissingField" | "Repository" | "Uuid";
}

export function isEditFolderError(error: any): error is EditFolderError;

export interface EditSendError extends Error {
  name: "EditSendError";
  variant:
    | "ItemNotFound"
    | "Crypto"
    | "Api"
    | "EmptyEmailList"
    | "MissingField"
    | "Repository"
    | "Uuid"
    | "SendParse"
    | "IdMismatch";
}

export function isEditSendError(error: any): error is EditSendError;

export interface EmergencyAccessAcceptError extends Error {
  name: "EmergencyAccessAcceptError";
  variant: "Api";
}

export function isEmergencyAccessAcceptError(error: any): error is EmergencyAccessAcceptError;

export interface EmergencyAccessApproveError extends Error {
  name: "EmergencyAccessApproveError";
  variant: "Api";
}

export function isEmergencyAccessApproveError(error: any): error is EmergencyAccessApproveError;

export interface EmergencyAccessConfirmError extends Error {
  name: "EmergencyAccessConfirmError";
  variant: "Api" | "Crypto";
}

export function isEmergencyAccessConfirmError(error: any): error is EmergencyAccessConfirmError;

export interface EmergencyAccessDeleteError extends Error {
  name: "EmergencyAccessDeleteError";
  variant: "Api";
}

export function isEmergencyAccessDeleteError(error: any): error is EmergencyAccessDeleteError;

export interface EmergencyAccessGetError extends Error {
  name: "EmergencyAccessGetError";
  variant: "Api" | "MissingField";
}

export function isEmergencyAccessGetError(error: any): error is EmergencyAccessGetError;

export interface EmergencyAccessGetGrantorPoliciesError extends Error {
  name: "EmergencyAccessGetGrantorPoliciesError";
  variant: "Api" | "PolicyParse";
}

export function isEmergencyAccessGetGrantorPoliciesError(
  error: any,
): error is EmergencyAccessGetGrantorPoliciesError;

export interface EmergencyAccessInitiateError extends Error {
  name: "EmergencyAccessInitiateError";
  variant: "Api";
}

export function isEmergencyAccessInitiateError(error: any): error is EmergencyAccessInitiateError;

export interface EmergencyAccessInviteError extends Error {
  name: "EmergencyAccessInviteError";
  variant: "Api";
}

export function isEmergencyAccessInviteError(error: any): error is EmergencyAccessInviteError;

export interface EmergencyAccessListGrantedError extends Error {
  name: "EmergencyAccessListGrantedError";
  variant: "Api" | "MissingField";
}

export function isEmergencyAccessListGrantedError(
  error: any,
): error is EmergencyAccessListGrantedError;

export interface EmergencyAccessListTrustedError extends Error {
  name: "EmergencyAccessListTrustedError";
  variant: "Api" | "MissingField";
}

export function isEmergencyAccessListTrustedError(
  error: any,
): error is EmergencyAccessListTrustedError;

export interface EmergencyAccessReinviteError extends Error {
  name: "EmergencyAccessReinviteError";
  variant: "Api";
}

export function isEmergencyAccessReinviteError(error: any): error is EmergencyAccessReinviteError;

export interface EmergencyAccessRejectError extends Error {
  name: "EmergencyAccessRejectError";
  variant: "Api";
}

export function isEmergencyAccessRejectError(error: any): error is EmergencyAccessRejectError;

export interface EmergencyAccessTakeoverError extends Error {
  name: "EmergencyAccessTakeoverError";
  variant: "Api" | "MissingField" | "Crypto" | "MasterPassword";
}

export function isEmergencyAccessTakeoverError(error: any): error is EmergencyAccessTakeoverError;

export interface EmergencyAccessUpdateError extends Error {
  name: "EmergencyAccessUpdateError";
  variant: "Api";
}

export function isEmergencyAccessUpdateError(error: any): error is EmergencyAccessUpdateError;

export interface EmergencyAccessViewError extends Error {
  name: "EmergencyAccessViewError";
  variant: "Api" | "MissingField" | "Crypto" | "VaultParse";
}

export function isEmergencyAccessViewError(error: any): error is EmergencyAccessViewError;

export interface EncryptError extends Error {
  name: "EncryptError";
  variant: "Crypto" | "BlobEncryption" | "MissingUserId";
}

export function isEncryptError(error: any): error is EncryptError;

export interface EncryptFileError extends Error {
  name: "EncryptFileError";
  variant: "Encrypt" | "Io";
}

export function isEncryptFileError(error: any): error is EncryptFileError;

export interface EncryptionSettingsError extends Error {
  name: "EncryptionSettingsError";
  variant:
    | "Crypto"
    | "CryptoInitialization"
    | "MissingPrivateKey"
    | "UserIdAlreadySet"
    | "WrongPin"
    | "PinUnlockNotAvailable"
    | "UserKeyStateUpdateFailed"
    | "UserKeyStateRetrievalFailed"
    | "InvalidUpgradeToken"
    | "KeyConnectorRetrievalFailed"
    | "LocalUserDataKeyInitFailed"
    | "LocalUserDataKeyLoadFailed"
    | "LocalUserDataMigrationFailed";
}

export function isEncryptionSettingsError(error: any): error is EncryptionSettingsError;

export interface EnrollAdminPasswordResetError extends Error {
  name: "EnrollAdminPasswordResetError";
  variant: "Crypto";
}

export function isEnrollAdminPasswordResetError(error: any): error is EnrollAdminPasswordResetError;

export interface ExportError extends Error {
  name: "ExportError";
  variant:
    | "MissingField"
    | "NotAuthenticated"
    | "Csv"
    | "Cxf"
    | "Json"
    | "EncryptedJson"
    | "TermiVaultCrypto"
    | "Cipher";
}

export function isExportError(error: any): error is ExportError;

export interface FetchSendError extends Error {
  name: "FetchSendError";
  variant: "Api" | "MissingField" | "Repository" | "SendParse";
}

export function isFetchSendError(error: any): error is FetchSendError;

export interface GenBytesError extends Error {
  name: "GenBytesError";
  variant: "TooManyBytes";
}

export function isGenBytesError(error: any): error is GenBytesError;

export interface GenRangeError extends Error {
  name: "GenRangeError";
  variant: "InvalidRange";
}

export function isGenRangeError(error: any): error is GenRangeError;

export interface GetAssignedOrgCiphersAdminError extends Error {
  name: "GetAssignedOrgCiphersAdminError";
  variant: "Api" | "VaultParse";
}

export function isGetAssignedOrgCiphersAdminError(
  error: any,
): error is GetAssignedOrgCiphersAdminError;

export interface GetCipherError extends Error {
  name: "GetCipherError";
  variant: "ItemNotFound" | "Crypto" | "Repository";
}

export function isGetCipherError(error: any): error is GetCipherError;

export interface GetFileDownloadDataError extends Error {
  name: "GetFileDownloadDataError";
  variant: "NotFound" | "Api";
}

export function isGetFileDownloadDataError(error: any): error is GetFileDownloadDataError;

export interface GetFolderError extends Error {
  name: "GetFolderError";
  variant: "ItemNotFound" | "Crypto" | "Repository";
}

export function isGetFolderError(error: any): error is GetFolderError;

export interface GetOrganizationCiphersAdminError extends Error {
  name: "GetOrganizationCiphersAdminError";
  variant: "VaultParse" | "Api";
}

export function isGetOrganizationCiphersAdminError(
  error: any,
): error is GetOrganizationCiphersAdminError;

export interface GetSendError extends Error {
  name: "GetSendError";
  variant: "ItemNotFound" | "Crypto" | "MissingField" | "Repository";
}

export function isGetSendError(error: any): error is GetSendError;

export interface ImportError extends Error {
  name: "ImportError";
  variant:
    | "KdbxInvalidFormat"
    | "KdbxFileTooLarge"
    | "KdbxWrongCredentials"
    | "KdbxCorruptOrUnsupported"
    | "OnePasswordInvalidEmail"
    | "OnePasswordInvalidSignInAddress"
    | "OnePasswordInvalidSecretKey"
    | "OnePasswordBadCredentials"
    | "OnePasswordTwoFactorRequired"
    | "OnePasswordTwoFactorFailed"
    | "OnePasswordCanceled"
    | "OnePasswordDenied"
    | "OnePasswordVerificationCodeFailed"
    | "OnePasswordUnsupported"
    | "OnePasswordNetwork"
    | "OnePasswordInternal"
    | "OnePasswordDecryption"
    | "NotAuthenticated"
    | "Api"
    | "TermiVaultCrypto"
    | "KeeperCrypto"
    | "Export";
}

export function isImportError(error: any): error is ImportError;

export interface InviteLinkError extends Error {
  name: "InviteLinkError";
  variant: "Invite" | "Api" | "Crypto" | "MissingField" | "ParseFailure" | "NoAllowedDomains";
}

export function isInviteLinkError(error: any): error is InviteLinkError;

export interface KeyGenerationError extends Error {
  name: "KeyGenerationError";
  variant: "KeyGeneration" | "KeyConversion";
}

export function isKeyGenerationError(error: any): error is KeyGenerationError;

export interface KeyIdBackfillError extends Error {
  name: "KeyIdBackfillError";
  variant: "UserKeyNotAvailable" | "NoKeyId" | "StateBridgeNotRegistered" | "Api";
}

export function isKeyIdBackfillError(error: any): error is KeyIdBackfillError;

export interface KeyPairRegenerationError extends Error {
  name: "KeyPairRegenerationError";
  variant: "UserKeyNotAvailable" | "Api" | "Crypto";
}

export function isKeyPairRegenerationError(error: any): error is KeyPairRegenerationError;

export interface MakeKeysError extends Error {
  name: "MakeKeysError";
  variant:
    | "AccountCryptographyInitialization"
    | "MasterPasswordDerivation"
    | "RequestModelCreation"
    | "Crypto";
}

export function isMakeKeysError(error: any): error is MakeKeysError;

export interface ManagedSettingsError extends Error {
  name: "ManagedSettingsError";
  variant: "Decode";
}

export function isManagedSettingsError(error: any): error is ManagedSettingsError;

export interface MasterPasswordError extends Error {
  name: "MasterPasswordError";
  variant:
    | "EncryptionKeyMalformed"
    | "KdfMalformed"
    | "InvalidKdfConfiguration"
    | "KeyIdMalformed"
    | "MissingField"
    | "Crypto"
    | "WrongPassword";
}

export function isMasterPasswordError(error: any): error is MasterPasswordError;

export interface MigrateToKeyConnectorError extends Error {
  name: "MigrateToKeyConnectorError";
  variant: "UserKeyNotAvailable" | "Crypto" | "Api" | "KeyConnectorApi";
}

export function isMigrateToKeyConnectorError(error: any): error is MigrateToKeyConnectorError;

export interface MoveCipherError extends Error {
  name: "MoveCipherError";
  variant: "Api" | "Repository";
}

export function isMoveCipherError(error: any): error is MoveCipherError;

export interface OrganizationDomainsError extends Error {
  name: "OrganizationDomainsError";
  variant: "Api" | "MissingField";
}

export function isOrganizationDomainsError(error: any): error is OrganizationDomainsError;

export interface OrganizationKeyIdBackfillError extends Error {
  name: "OrganizationKeyIdBackfillError";
  variant: "NotUnlocked" | "OrganizationStateNotAvailable" | "Api";
}

export function isOrganizationKeyIdBackfillError(
  error: any,
): error is OrganizationKeyIdBackfillError;

export interface OrganizationUsersManagementError extends Error {
  name: "OrganizationUsersManagementError";
  variant: "Api" | "MissingField";
}

export function isOrganizationUsersManagementError(
  error: any,
): error is OrganizationUsersManagementError;

export interface PasswordError extends Error {
  name: "PasswordError";
  variant: "NoCharacterSetEnabled" | "InvalidLength";
}

export function isPasswordError(error: any): error is PasswordError;

export interface PasswordLoginError extends Error {
  name: "PasswordLoginError";
  variant: "InvalidUsernameOrPassword" | "PasswordAuthenticationDataDerivation" | "Unknown";
}

export function isPasswordLoginError(error: any): error is PasswordLoginError;

export interface PasswordPreloginError extends Error {
  name: "PasswordPreloginError";
  variant: "Api" | "Unknown";
}

export function isPasswordPreloginError(error: any): error is PasswordPreloginError;

export interface PasswordRulesError extends Error {
  name: "PasswordRulesError";
  variant: "Parse" | "InvalidLength";
}

export function isPasswordRulesError(error: any): error is PasswordRulesError;

export interface PeerStartError extends Error {
  name: "PeerStartError";
}

export function isPeerStartError(error: any): error is PeerStartError;

export interface PinSettingsError extends Error {
  name: "PinSettingsError";
  variant: "SetPinState";
}

export function isPinSettingsError(error: any): error is PinSettingsError;

export interface ReceiveError extends Error {
  name: "ReceiveError";
  variant: "Channel" | "Timeout" | "Cancelled";
}

export function isReceiveError(error: any): error is ReceiveError;

export interface RegistrationError extends Error {
  name: "RegistrationError";
  variant: "KeyConnectorApi" | "Api" | "Crypto" | "InvalidInput";
}

export function isRegistrationError(error: any): error is RegistrationError;

export interface ReinitUserCryptoError extends Error {
  name: "ReinitUserCryptoError";
  variant:
    | "NotUnlocked"
    | "InvalidAccountCryptographicState"
    | "LocalMigrationFailed"
    | "InvalidUpgradeToken"
    | "CryptoInitialization"
    | "StateBridgeNotRegistered";
}

export function isReinitUserCryptoError(error: any): error is ReinitUserCryptoError;

export interface RemoveSendPasswordError extends Error {
  name: "RemoveSendPasswordError";
  variant: "Api" | "Crypto" | "MissingField" | "Repository" | "SendParse";
}

export function isRemoveSendPasswordError(error: any): error is RemoveSendPasswordError;

export interface RenewFileUploadUrlError extends Error {
  name: "RenewFileUploadUrlError";
  variant: "Api" | "MissingField";
}

export function isRenewFileUploadUrlError(error: any): error is RenewFileUploadUrlError;

export interface RequestError extends Error {
  name: "RequestError";
  variant: "Subscribe" | "Receive" | "Timeout" | "Send" | "Unreachable" | "Rpc";
}

export function isRequestError(error: any): error is RequestError;

export interface RestoreCipherAdminError extends Error {
  name: "RestoreCipherAdminError";
  variant: "Api" | "VaultParse" | "Crypto";
}

export function isRestoreCipherAdminError(error: any): error is RestoreCipherAdminError;

export interface RestoreCipherError extends Error {
  name: "RestoreCipherError";
  variant: "Api" | "VaultParse" | "Repository" | "Crypto";
}

export function isRestoreCipherError(error: any): error is RestoreCipherError;

export interface RotateCryptographyStateError extends Error {
  name: "RotateCryptographyStateError";
  variant: "KeyMissing" | "InvalidData";
}

export function isRotateCryptographyStateError(error: any): error is RotateCryptographyStateError;

export interface RotateUserKeysError extends Error {
  name: "RotateUserKeysError";
  variant:
    | "Api"
    | "Crypto"
    | "InvalidPublicKey"
    | "KeyConnectorApi"
    | "UntrustedKey"
    | "OldAttachments"
    | "UpgradeRequired";
}

export function isRotateUserKeysError(error: any): error is RotateUserKeysError;

export interface SendAccessDecryptError extends Error {
  name: "SendAccessDecryptError";
  variant: "Crypto" | "Key";
}

export function isSendAccessDecryptError(error: any): error is SendAccessDecryptError;

export interface SendAccessKeyError extends Error {
  name: "SendAccessKeyError";
  variant: "InvalidEncoding" | "InvalidLength";
}

export function isSendAccessKeyError(error: any): error is SendAccessKeyError;

export interface SendDecryptError extends Error {
  name: "SendDecryptError";
  variant: "Crypto";
}

export function isSendDecryptError(error: any): error is SendDecryptError;

export interface SendEncryptError extends Error {
  name: "SendEncryptError";
  variant: "Crypto";
}

export function isSendEncryptError(error: any): error is SendEncryptError;

export interface SendSyncError extends Error {
  name: "SendSyncError";
  variant: "Repository";
}

export function isSendSyncError(error: any): error is SendSyncError;

export interface ServerCommunicationConfigRepositoryError extends Error {
  name: "ServerCommunicationConfigRepositoryError";
  variant: "Get" | "Save";
}

export function isServerCommunicationConfigRepositoryError(
  error: any,
): error is ServerCommunicationConfigRepositoryError;

export interface SshKeyExportError extends Error {
  name: "SshKeyExportError";
  variant: "KeyConversion";
}

export function isSshKeyExportError(error: any): error is SshKeyExportError;

export interface SshKeyImportError extends Error {
  name: "SshKeyImportError";
  variant: "Parsing" | "PasswordRequired" | "WrongPassword" | "UnsupportedKeyType";
}

export function isSshKeyImportError(error: any): error is SshKeyImportError;

export interface StateRegistryError extends Error {
  name: "StateRegistryError";
  variant: "DatabaseNotInitialized" | "Database";
}

export function isStateRegistryError(error: any): error is StateRegistryError;

export interface SubscribeError extends Error {
  name: "SubscribeError";
  variant: "NotStarted";
}

export function isSubscribeError(error: any): error is SubscribeError;

export interface SyncError extends Error {
  name: "SyncError";
  variant: "Network" | "Data";
}

export function isSyncError(error: any): error is SyncError;

export interface TestError extends Error {
  name: "TestError";
}

export function isTestError(error: any): error is TestError;

export interface TotpError extends Error {
  name: "TotpError";
  variant: "InvalidOtpauth" | "MissingSecret" | "Crypto";
}

export function isTotpError(error: any): error is TotpError;

export interface TypedReceiveError extends Error {
  name: "TypedReceiveError";
  variant: "Channel" | "Timeout" | "Cancelled" | "Typing";
}

export function isTypedReceiveError(error: any): error is TypedReceiveError;

export interface UnlockError extends Error {
  name: "UnlockError";
  variant: "AlreadyUnlocked" | "EncryptionSettings" | "Unknown";
}

export function isUnlockError(error: any): error is UnlockError;

export interface UploadSendFileError extends Error {
  name: "UploadSendFileError";
  variant: "Api" | "Reqwest" | "RenewFileUploadUrl";
}

export function isUploadSendFileError(error: any): error is UploadSendFileError;

export interface UsernameError extends Error {
  name: "UsernameError";
  variant: "InvalidApiKey" | "Unknown" | "ResponseContent" | "Reqwest";
}

export function isUsernameError(error: any): error is UsernameError;

export interface WebConnectorError extends Error {
  name: "WebConnectorError";
  variant: "MalformedParameter" | "PayloadTooLarge" | "StateMismatch" | "Handshake";
}

export function isWebConnectorError(error: any): error is WebConnectorError;

export type UnsignedSharedKey = Tagged<string, "UnsignedSharedKey">;

/**
 * @deprecated Use PasswordManagerClient instead
 */
export type TermiVaultClient = PasswordManagerClient;

/**
 * Asks the user for a 1Password two-step verification code during a direct import.
 */
export interface OnePasswordTwoFactorUi {
  /**
   * Provides a TOTP passcode for the given zero-based attempt. A wrong code restarts the
   * sign-in, so `attempt` grows as the user retries.
   *
   * @returns the passcode, or undefined if the user declined to provide one.
   */
  provideTotp(attempt: number): Promise<string | undefined>;
}

/**
 * Takes the user through a 1Password single sign-on login during a direct import.
 */
export interface OnePasswordSsoUi {
  /**
   * Opens `ssoLoginUrl`, usually in a browser, and waits for the identity provider to redirect
   * to `redirectTo`.
   *
   * @returns the full URL the identity provider redirected to, or undefined if the user gave up.
   */
  performSsoLogin(ssoLoginUrl: string, redirectTo: string): Promise<string | undefined>;

  /**
   * Shows the device enrollment UI. Called once per import: every import is a new device.
   */
  beginSsoEnrollment(): Promise<OnePasswordSsoEnrollment>;
}

/**
 * A device enrollment in progress. `endEnrollment` is called exactly once when it ends, unless the
 * import is dropped halfway.
 */
export interface OnePasswordSsoEnrollment {
  /**
   * Resolves when the user cancels the enrollment; a rejection counts as a cancellation. Keep it
   * pending while the enrollment runs, and settle it once `endEnrollment` is called so the
   * object can be released.
   */
  cancelled(): Promise<void>;

  /** Shows the stage the enrollment has reached. */
  updateStatus(status: OnePasswordSsoEnrollmentStatus, message: string): Promise<void>;

  /**
   * Asks for the verification code the approving device shows, for the given zero-based
   * attempt. From the second attempt on, the previous code was wrong and the approving device
   * shows a new one. The user gets three attempts.
   *
   * @returns the code, or undefined if the user declined to provide one.
   */
  provideVerificationCode(attempt: number): Promise<string | undefined>;

  /** Closes the enrollment UI. */
  endEnrollment(result: OnePasswordSsoEnrollmentResult): Promise<void>;
}

/**
 * Platform API interface for acquiring SSO cookies.
 *
 * Platform clients implement this interface to handle cookie acquisition
 * through browser redirects or other platform-specific mechanisms.
 */
export interface ServerCommunicationConfigPlatformApi {
  /**
   * Acquires cookies using the provided vault URL.
   *
   * This typically involves redirecting to an IdP login page and extracting
   * cookies from the load balancer response. For sharded cookies, returns
   * multiple entries with names like "CookieName-0", "CookieName-1", etc.
   *
   * @param vaultUrl The full vault URL (e.g., "https://vault.bitwarden.com" or "https://localhost:8000")
   * @returns An array of AcquiredCookie objects, or undefined if acquisition failed or was cancelled
   */
  acquireCookies(vaultUrl: string): Promise<AcquiredCookie[] | undefined>;
}

/**
 * Repository interface for storing server communication configuration.
 *
 * Implementations use StateProvider (or equivalent storage mechanism) to
 * persist configuration across sessions. The domain is typically the vault
 * server's domain name (e.g., "vault.acme.com").
 */
export interface ServerCommunicationConfigRepository {
  /**
   * Retrieves the server communication configuration for a given domain.
   *
   * @param domain The server domain (e.g., "vault.acme.com")
   * @returns The configuration if it exists, undefined otherwise
   */
  get(domain: string): Promise<ServerCommunicationConfig | undefined>;

  /**
   * Saves the server communication configuration for a given domain.
   *
   * @param domain The server domain (e.g., "vault.acme.com")
   * @param config The configuration to store
   */
  save(domain: string, config: ServerCommunicationConfig): Promise<void>;
}

export interface AutotypeDriver {
  /**
   * Enable or disable autotype. Returns if setting
   * the enabled state was successful or not.
   */
  set_autotype_enabled(enabled: boolean): Promise<boolean>;

  /**
   * Set the keyboard shortcut. Returns a boolean representing
   * if setting the shortcut was successful or not.
   */
  set_autotype_keyboard_shortcut(shortcut: string[]): Promise<boolean>;

  /**
   * List the applications currently running. Returns an empty
   * array if none could be determined. Entries that do not match
   * `AutotypeRunningApp` are skipped.
   */
  list_running_apps(): Promise<AutotypeRunningApp[]>;
}

/**
 * Applies Autotype requests in the desktop render process.
 *
 * Implement each method as an `async` function. A method that throws synchronously or returns
 * a non-Promise value leaves the request without a response.
 */
export interface AutotypeRenderDriver {
  /**
   * Find the credentials to autotype into the focused app, as requested
   * by the main process when the user presses the autotype shortcut.
   * Returns the matching vault item's username and password, or
   * `undefined` if nothing matches.
   */
  get_autotype_credentials(app: AutotypeRunningApp): Promise<AutotypeCredentials | undefined>;
}

export interface BiometricsUnlock {
  /**
   * Returns the status of biometrics unlock for the given user.
   */
  get_biometrics_status(user_id: UserId): Promise<BiometricsStatus>;
  /**
   * Triggers a biometric unlock flow for the given user. Resolves with the
   * user's symmetric key on success, or `undefined` if the unlock was
   * canceled or otherwise failed.
   *
   * Please note, the user-key is only returned temporarily until
   * shared unlock is rolled out and will be removed afterwards.
   */
  unlock_biometrics(user_id: UserId): Promise<SymmetricKey | undefined>;
  /**
   * Triggers a biometrics UV check. Retruns true if the check succeeded.
   */
  authenticate_biometrics(): Promise<boolean>;
}

export interface IpcCommunicationBackendSender {
  /** The SDK frees `message` once the returned promise settles, so it must not be kept. */
  send(message: OutgoingMessage): Promise<void>;
  /**
   * Optional. Resolves a broadcast group into the endpoints that are currently its members.
   * When omitted, or when it throws, every group resolves to `"Unsupported"` and broadcasts fail
   * without delivering anything.
   */
  resolve?(group: BroadcastGroup): Promise<BroadcastResolution>;
}

export interface IpcSessionRepository {
  get(endpoint: Endpoint): Promise<any | undefined>;
  save(endpoint: Endpoint, session: any): Promise<void>;
  remove(endpoint: Endpoint): Promise<void>;
}

export interface Repository<T> {
  get(id: string): Promise<T | null>;
  list(): Promise<T[]>;
  set(id: string, value: T): Promise<void>;
  setBulk(values: [string, T][]): Promise<void>;
  remove(id: string): Promise<void>;
  removeBulk(keys: string[]): Promise<void>;
  removeAll(): Promise<void>;
}

export interface SharedUnlockDriver {
  lock_user(user_id: UserId): Promise<void>;
  unlock_user(user_id: UserId, user_key: SymmetricKey): Promise<void>;
  list_users(): Promise<UserId[]>;
  suppress_vault_timeout(user_id: UserId, suppression_duration: number): Promise<void>;
  get_client_name(): Promise<string>;
  get_vault_url(user_id: UserId): Promise<string | undefined>;
  on_peer_state(user_id: UserId, lock_state: PeerLockState): Promise<void>;
  set_last_manual_lock(user_id: UserId, locked_at: number): Promise<void>;
  get_last_manual_lock(user_id: UserId): Promise<number | undefined>;
}

export interface TokenProvider {
  get_access_token(): Promise<string | undefined>;
}

export type DataEnvelope = Tagged<string, "DataEnvelope">;

export type EncString = Tagged<string, "EncString">;

export type HighEntropySecret = Tagged<string, "HighEntropySecret">;

export type InviteSecret = Tagged<string, "InviteSecret">;

export type KeyId = Tagged<string, "KeyId">;

export type LegacyCompatSymmetricKeyEnvelope = Tagged<string, "LegacyCompatSymmetricKeyEnvelope">;

export type PasswordProtectedKeyEnvelope = Tagged<string, "PasswordProtectedKeyEnvelope">;

export type PublicKey = Tagged<string, "PublicKey">;

export type SealedOpenOrgInviteData = Tagged<string, "SealedOpenOrgInviteData">;

export type SecretProtectedKeyEnvelope = Tagged<string, "SecretProtectedKeyEnvelope">;

export type SignedPublicKey = Tagged<string, "SignedPublicKey">;

export type SignedSecurityState = string;

export type SymmetricKey = Tagged<string, "SymmetricKey">;

export type SymmetricKeyEnvelope = Tagged<string, "SymmetricKeyEnvelope">;

/**
 * A cookie acquired from the platform
 *
 * Represents a single cookie name/value pair as received from the browser or HTTP client.
 * For sharded cookies (AWS ALB pattern), each shard is a separate `AcquiredCookie` with
 * its own name including the `-{N}` suffix (e.g., `AWSELBAuthSessionCookie-0`).
 */
export interface AcquiredCookie {
  /**
   * Cookie name
   *
   * For sharded cookies, this includes the shard suffix (e.g., `AWSELBAuthSessionCookie-0`)
   * For unsharded cookies, this is the cookie name without any suffix.
   */
  name: string;
  /**
   * Cookie value
   */
  value: string;
}

/**
 * A group of endpoints that a message sent with
 * [`IpcClient::broadcast`](crate::IpcClient::broadcast) is delivered to.
 *
 * The platform resolves a group into its current members at send time (see
 * [`CommunicationBackend::resolve`](crate::traits::CommunicationBackend::resolve)). Each member
 * receives its own encrypted message over its own session, so a broadcast never weakens the
 * per-peer guarantees of a unicast send.
 */
export type BroadcastGroup = "AllBrowserForeground" | "AllBrowserBackground";

/**
 * A kind of client a peer may share unlock state with, independent of the IPC endpoint variants
 * that address its individual contexts (foreground/background, renderer/main).
 */
export type SharedUnlockClient = "Browser" | "Cli" | "Desktop" | "Web";

/**
 * A minimal set of data for a user in an organization. This provides
 * the context needed to evaluate the policies that are applied to the
 * user.
 */
export interface OrganizationUserPolicyContext {
  /**
   * The organization's unique ID.
   */
  id: OrganizationId;
  /**
   * The user's membership status in the organization.
   */
  status: OrganizationUserStatusType;
  /**
   * The user's role within the organization.
   */
  role: OrganizationUserType;
  /**
   * Whether the organization is enabled.
   */
  enabled: boolean;
  /**
   * Whether the organization's plan supports policies.
   */
  usePolicies: boolean;
  /**
   * Whether the user is acting on behalf of a provider
   * that manages the organization.
   */
  isProviderUser: boolean;
}

/**
 * A peer's lock state for a user, stripped of the key material [`LockState::Unlocked`] carries.
 *
 * Reported to the driver on every sync this device accepts, so a client can tell "a peer
 * answered, and it is locked" from "no peer answered at all".
 */
export type PeerLockState = "Locked" | "Unlocked";

/**
 * A persisted organization encryption key.
 *
 * Stored in a Repository keyed by [`OrganizationId`].
 * The `org_id` is included in the struct so it can be recovered from `Repository::list()`.
 */
export interface OrganizationSharedKey {
  /**
   * The organization this key belongs to.
   */
  org_id: OrganizationId;
  /**
   * The organization's shared encryption key.
   */
  key: UnsignedSharedKey;
}

/**
 * A point-in-time snapshot of administrator-forced configuration for this client.
 *
 * `settings` maps dotted keys (e.g. `"generator.password.length"`) to JSON-encoded
 * strings. A plain `String` is used (not `serde_json::Value`) because it has a UniFFI
 * representation. Callers parse on demand through [`get_as`](ManagementProfile::get_as).
 *
 * This is client configuration forced by an operating system's Unified Endpoint Management
 * (UEM/MDM) channel. It is not Vault Data and involves no cryptography.
 */
export interface ManagementProfile {
  /**
   * Schema version. Bumped when the dotted-key namespace changes incompatibly.
   */
  version: number;
  /**
   * Unix timestamp (seconds) at which the host last refreshed the profile.
   *
   * This field participates in equality, so two profiles carrying identical `settings` compare
   * unequal when the host re-read the source and re-stamped the timestamp. Do not use `==` to
   * detect whether the managed settings themselves changed; compare `settings` instead.
   */
  updatedAt: number;
  /**
   * Dotted key to JSON-encoded value string.
   */
  settings: Map<string, string>;
}

/**
 * A request structure for requesting a send access token from the API.
 */
export interface SendAccessTokenRequest {
  /**
   * The id of the send for which the access token is requested.
   */
  sendId: string;
  /**
   * The optional send access credentials.
   */
  sendAccessCredentials?: SendAccessCredentials;
}

/**
 * A response to an [`AutotypeGetCredentialsRequest`].
 */
export interface AutotypeGetCredentialsResponse {
  /**
   * The matching credentials, or `None` if no vault item matched.
   */
  credentials?: AutotypeCredentials;
}

/**
 * A response to an [`AutotypeListRunningAppsRequest`].
 */
export interface AutotypeListRunningAppsResponse {
  /**
   * The applications currently running.
   */
  apps: AutotypeRunningApp[];
}

/**
 * A response to an [`AutotypeSetEnabledRequest`].
 */
export interface AutotypeSetEnabledResponse {
  /**
   * Whether the requested change for enabling/disabling Autotype was applied.
   */
  success: boolean;
}

/**
 * A response to an [`AutotypeSetKeyboardShortcutRequest`].
 */
export interface AutotypeSetKeyboardShortcutResponse {
  /**
   * Whether the requested keyboard shortcut was applied.
   */
  success: boolean;
}

/**
 * A running application.
 */
export interface AutotypeRunningApp {
  /**
   * Human-readable name for the app, e.g. `Google Chrome`.
   */
  name: string;
  /**
   * Path to the app's executable.
   */
  path: string;
}

/**
 * A safe, structured reason for leaving source data unimported.
 */
export type SkippedReason = "NoAccess" | "Unsupported";

/**
 * A send access token which can be used to access a send.
 */
export interface SendAccessTokenResponse {
  /**
   * The actual token string.
   */
  token: string;
  /**
   * The timestamp in milliseconds when the token expires.
   */
  expiresAt: number;
}

/**
 * A set of keys where a given `DownstreamKey` is protected by an encrypted public/private
 * key-pair. The `DownstreamKey` is used to encrypt/decrypt data, while the public/private key-pair
 * is used to rotate the `DownstreamKey`.
 *
 * The `PrivateKey` is protected by an `UpstreamKey`, such as a `DeviceKey`, or `PrfKey`,
 * and the `PublicKey` is protected by the `DownstreamKey`. This setup allows:
 *
 *   - Access to `DownstreamKey` by knowing the `UpstreamKey`
 *   - Rotation to a `NewDownstreamKey` by knowing the current `DownstreamKey`, without needing
 *     access to the `UpstreamKey`
 */
export interface RotateableKeySet {
  /**
   * `DownstreamKey` protected by encapsulation key
   */
  encapsulatedDownstreamKey: UnsignedSharedKey;
  /**
   * Encapsulation key protected by `DownstreamKey`
   */
  encryptedEncapsulationKey: EncString;
  /**
   * Decapsulation key protected by `UpstreamKey`
   */
  encryptedDecapsulationKey: EncString;
}

/**
 * A single log event captured by the Flight Recorder.
 */
export interface FlightRecorderEvent {
  /**
   * Unix timestamp in milliseconds.
   */
  timestamp: number;
  /**
   * Log level (e.g. "DEBUG", "INFO", "WARN", "ERROR").
   */
  level: string;
  /**
   * Target module path (e.g. "bitwarden_core::client").
   */
  target: string;
  /**
   * Primary log message.
   */
  message: string;
  /**
   * Structured fields from the tracing event.
   */
  fields: Record<string, string>;
  /**
   * Process that produced the event (e.g. "browser-popup", "desktop-main"). Set by the
   * collecting context; `None` for events not yet attributed.
   */
  process?: string;
}

/**
 * A vault that could not be opened.
 */
export interface SkippedVault {
  /**
   * The vault's 1Password uuid.
   */
  id: string;
  /**
   * The active item count advertised by 1Password, when present.
   */
  item_count: number | undefined;
  /**
   * Why the vault could not be opened.
   */
  reason: SkippedReason;
}

/**
 * Active feature flags for the SDK.
 */
export interface FeatureFlags extends Map<string, boolean> {}

/**
 * Admin-configured settings controlling who can create, delete, and manage collections and
 * items.
 */
export interface CollectionManagementSettings {
  /**
   * Whether collection creation is restricted to owners and admins only.
   *
   * When `false`, any member can create collections and automatically receives manage
   * permissions over collections they create.
   */
  limitCollectionCreation: boolean;
  /**
   * Whether collection deletion is restricted to owners and admins only.
   *
   * When `true`, regular users cannot delete collections that they manage.
   */
  limitCollectionDeletion: boolean;
  /**
   * Whether item deletion is restricted to members with the Manage collection permission.
   *
   * When `false`, members with Edit permission can also delete items within their collections.
   */
  limitItemDeletion: boolean;
  /**
   * Whether owners and admins have implicit manage permissions over all collections.
   *
   * When `true`, owners and admins can alter items, groups, and permissions across all
   * collections without requiring explicit collection assignments.
   * When `false`, admins can only access collections where they have been explicitly assigned.
   */
  allowAdminAccessToAllCollectionItems: boolean;
}

/**
 * An emergency access seen by the grantee, describing the grantor who trusts them.
 */
export interface GrantorEmergencyAccess {
  /**
   * The emergency access ID.
   */
  id: EmergencyAccessId;
  /**
   * The grantor's user ID.
   */
  grantorId: UserId;
  /**
   * The grantor's name.
   */
  name: string | undefined;
  /**
   * The grantor's email.
   */
  email: string | undefined;
  /**
   * What the current user may do once access is granted.
   */
  type: EmergencyAccessType;
  /**
   * Where the emergency access is in its lifecycle.
   */
  status: EmergencyAccessStatus;
  /**
   * Days after a request until access is granted automatically.
   */
  waitTimeDays: number;
  /**
   * The grantor's avatar color.
   */
  avatarColor: string | undefined;
}

/**
 * An emergency access seen by the grantor, describing the trusted grantee.
 */
export interface GranteeEmergencyAccess {
  /**
   * The emergency access ID.
   */
  id: EmergencyAccessId;
  /**
   * The grantee's user ID, absent until the grantee accepted the invite.
   */
  granteeId: UserId | undefined;
  /**
   * The grantee's name.
   */
  name: string | undefined;
  /**
   * The grantee's email.
   */
  email: string | undefined;
  /**
   * What the grantee may do once access is granted.
   */
  type: EmergencyAccessType;
  /**
   * Where the emergency access is in its lifecycle.
   */
  status: EmergencyAccessStatus;
  /**
   * Days after a request until access is granted automatically.
   */
  waitTimeDays: number;
  /**
   * The grantee's avatar color.
   */
  avatarColor: string | undefined;
}

/**
 * An existing organization collection to assign an org import to. `type` distinguishes the
 * "My items" default collection (import.rs converts groups to personal folders instead of
 * nested collections) from a normal shared collection.
 */
export interface ImportTargetCollection {
  id: CollectionId;
  name: string;
  type: CollectionType;
}

/**
 * An existing personal folder to nest a personal import under.
 */
export interface ImportTargetFolder {
  id: FolderId;
  name: string;
}

/**
 * An item that could not be read from an otherwise accessible vault.
 */
export interface SkippedItem {
  /**
   * The item's 1Password uuid.
   */
  id: string;
  /**
   * The title, when the overview decrypted before another payload failed.
   */
  name: string | undefined;
  /**
   * The item's category, available without decrypting its payloads.
   */
  category: ItemCategory;
  /**
   * Why the item could not be read.
   */
  reason: SkippedReason;
}

/**
 * An organization invite link with reconstructed URL for display by the client.
 */
export interface OrganizationInviteLinkView {
  /**
   * Unique identifier of the invite link.
   */
  id: Uuid;
  /**
   * The organization this invite link belongs to.
   */
  organizationId: OrganizationId;
  /**
   * Email domains permitted to redeem this invite link.
   */
  allowedDomains: string[];
  /**
   * Whether invitees can self-confirm using this invite link.
   */
  supportsConfirmation: boolean;
  /**
   * When the invite link was created.
   */
  creationDate: DateTime<Utc>;
  /**
   * The invite link URL fragment (to be appended on the web vault URL).
   * Example format: #/join/{org_id}/{code}?key={key}
   */
  urlFragment: string;
}

/**
 * An organization policy in the raw data format that is sent over the FFI.
 *
 * This is the storage-layer record. It is resolved into a strongly-typed,
 * per-policy projection at the enforcement boundary.
 */
export interface Policy {
  /**
   * The policy's unique ID.
   */
  id: PolicyId;
  /**
   * The organization this policy belongs to.
   */
  organizationId: OrganizationId;
  /**
   * The type of policy.
   */
  type: PolicyType;
  /**
   * The policy's additional configuration data as a JSON string, if any.
   */
  data: string | undefined;
  /**
   * Whether the policy is enabled.
   */
  enabled: boolean;
  /**
   * When the policy was last modified.
   */
  revisionDate: DateTime<Utc> | undefined;
}

/**
 * An organization's SSO and Key Connector settings.
 *
 * This mirrors the server's fields rather than modelling them as an enum, because the server
 * does not enforce the relationships between them: for example, a decryption type and Key
 * Connector URL can be present while SSO is disabled.
 */
export interface SsoSettings {
  /**
   * Whether SSO login is currently enabled for this organization.
   */
  enabled: boolean;
  /**
   * The organization's SSO identifier.
   */
  identifier: string | undefined;
  /**
   * The decryption type used for SSO members. `None` when no SSO configuration has been
   * saved.
   */
  memberDecryptionType: MemberDecryptionType | undefined;
  /**
   * Whether members decrypt via Key Connector, as computed by the server.
   */
  keyConnectorEnabled: boolean;
  /**
   * The URL of the Key Connector service. Only meaningful when
   * [`key_connector_enabled`](Self::key_connector_enabled) is `true`.
   */
  keyConnectorUrl: string | undefined;
}

/**
 * Any keys / cryptographic protection "downstream" from the account symmetric key (user key).
 * Private keys are protected by the user key.
 */
export type WrappedAccountCryptographicState =
  | { V1: { private_key: EncString } }
  | {
      V2: {
        private_key: EncString;
        signed_public_key: SignedPublicKey;
        signing_key: EncString;
        security_state: SignedSecurityState;
      };
    };

/**
 * Any unexpected error that occurs when making requests to identity. This could be
 * local/transport/decoding failure from the HTTP client (DNS/TLS/connect/read timeout,
 * connection reset, or JSON decode failure on a success response) or non-2xx response with an
 * unexpected body or status. Used when decoding the server's error payload into
 * `SendAccessTokenApiErrorResponse` fails, or for 5xx responses where no structured error is
 * available.
 */
export type UnexpectedIdentityError = string;

/**
 * Auth requests supports multiple initialization methods.
 */
export type AuthRequestMethod =
  | { userKey: { protected_user_key: UnsignedSharedKey } }
  | { masterKey: { protected_master_key: UnsignedSharedKey; auth_request_key: EncString } };

/**
 * Available fields on a cipher and can be copied from a the list view in the UI.
 */
export type CopyableCipherFields =
  | "LoginUsername"
  | "LoginPassword"
  | "LoginTotp"
  | "CardNumber"
  | "CardSecurityCode"
  | "IdentityUsername"
  | "IdentityEmail"
  | "IdentityPhone"
  | "IdentityAddress"
  | "SshKey"
  | "SecureNotes"
  | "BankAccountNameOnAccount"
  | "BankAccountAccountNumber"
  | "BankAccountRoutingNumber"
  | "BankAccountBranchNumber"
  | "BankAccountPin"
  | "BankAccountIban"
  | "BankAccountSwift"
  | "PassportGivenName"
  | "PassportSurname"
  | "PassportPassportNumber"
  | "PassportNationalIdentificationNumber"
  | "DriversLicenseFirstName"
  | "DriversLicenseMiddleName"
  | "DriversLicenseLastName"
  | "DriversLicenseLicenseNumber";

/**
 * Base64 encoded data
 *
 * Is indifferent about padding when decoding, but always produces padding when encoding.
 */
export type B64 = string;

/**
 * Basic client behavior settings. These settings specify the various targets and behavior of the
 * TermiVault Client. They are optional and uneditable once the client is initialized.
 *
 * Set the fields you need and take the rest from [`Default`], so that adding a field doesn't
 * break callers:
 *
 * ```
 * # use bitwarden_core::ClientSettings;
 * let settings = ClientSettings {
 *     identity_url: "https://identity.bitwarden.eu".to_string(),
 *     api_url: "https://api.bitwarden.eu".to_string(),
 *     ..Default::default()
 * };
 * ```
 */
export interface ClientSettings {
  /**
   * The identity url of the targeted TermiVault instance. Defaults to `https://identity.bitwarden.com`
   */
  identityUrl?: string;
  /**
   * The api url of the targeted TermiVault instance. Defaults to `https://api.bitwarden.com`
   */
  apiUrl?: string;
  /**
   * The user_agent to sent to TermiVault. Defaults to `TermiVault Rust-SDK`
   */
  userAgent?: string;
  /**
   * Device type to send to TermiVault. Defaults to SDK
   */
  deviceType?: DeviceType;
  /**
   * Device identifier to send to TermiVault. Optional for now in transition period.
   */
  deviceIdentifier?: string | undefined;
  /**
   * TermiVault Client Version to send to TermiVault. Optional for now in transition period.
   */
  bitwardenClientVersion?: string | undefined;
  /**
   * TermiVault Package Type to send to TermiVault. We should evaluate this field to see if it
   * should be optional later.
   */
  bitwardenPackageType?: string | undefined;
}

/**
 * Basic information about the organization.
 */
export interface OrganizationDetails {
  /**
   * Unique identifier for the organization.
   */
  id: OrganizationId;
  /**
   * Display name of the organization.
   */
  name: string;
  /**
   * Whether the organization is currently enabled.
   */
  enabled: boolean;
  /**
   * Whether the organization has both a public and private key configured.
   */
  hasPublicAndPrivateKeys: boolean;
  /**
   * The id of the organization key, as recorded by the server. `None` when the server has not
   * recorded one yet.
   */
  keyId?: KeyId;
}

/**
 * Bootstrap configuration for server communication
 */
export type BootstrapConfig =
  { type: "direct" } | ({ type: "ssoCookieVendor" } & SsoCookieVendorConfig);

/**
 * Bootstrap configuration variant for [`SetCommunicationTypeRequest`]
 */
export type BootstrapConfigRequest =
  { type: "direct" } | ({ type: "ssoCookieVendor" } & SsoCookieVendorConfigRequest);

/**
 * Common login response model used across different login methods.
 */
export type LoginResponse = { Authenticated: LoginSuccessResponse };

/**
 * Configuration data for the Account Recovery Administration policy.
 */
export interface ResetPasswordPolicyData {
  /**
   * Whether members are automatically enrolled in account recovery when
   * they join the organization.
   */
  autoEnrollEnabled?: boolean;
}

/**
 * Configuration data for the Automatic App Log-in policy.
 */
export interface AutomaticAppLogInPolicyData {
  /**
   * The identity provider host used for automatic single sign-on into apps.
   */
  idpHost?: string;
}

/**
 * Configuration data for the Fill Assist policy.
 */
export interface FillAssistPolicyData {
  /**
   * Overrides the default Fill Assist rules feed URL. Absent when the organization has
   * not configured a custom URL, in which case clients fall back to their server
   * configuration or the built-in default.
   */
  rulesUrl?: string;
}

/**
 * Configuration data for the Maximum Vault Timeout policy.
 */
export interface MaximumVaultTimeoutPolicyData {
  /**
   * The kind of vault timeout enforced. Serialized as `type` on the wire.
   */
  type?: VaultTimeoutType;
  /**
   * The maximum allowed vault timeout, in minutes.
   */
  minutes?: number;
  /**
   * The action taken when the vault times out.
   */
  action?: VaultTimeoutAction;
}

/**
 * Configuration data for the Organization Data Ownership policy.
 *
 * Note: the client also sends a `defaultUserCollectionName` in the request
 * metadata (not in the policy `data` blob), so it is intentionally not
 * modeled here.
 */
export interface OrganizationDataOwnershipPolicyData {
  /**
   * Whether members may transfer individual items into their personal vault.
   */
  enableIndividualItemsTransfer?: boolean;
}

/**
 * Configuration data for the Organization User Notification policy: an
 * organization-configured banner shown to members in their vault.
 */
export interface OrganizationUserNotificationPolicyData {
  /**
   * The banner header text.
   */
  header?: string;
  /**
   * The banner description text.
   */
  description?: string;
  /**
   * The label for the banner's call-to-action button.
   */
  buttonText?: string;
  /**
   * Whether the banner is shown after every login rather than once.
   */
  showAfterEveryLogin?: boolean;
}

/**
 * Configuration data for the Password Generator policy. Each field, when set,
 * enforces a minimum or a required option on the member's generator.
 */
export interface PasswordGeneratorPolicyData {
  /**
   * Forces the generator type; `None` leaves the choice to the member.
   */
  overridePasswordType?: PasswordGeneratorType;
  /**
   * Minimum password length.
   */
  minLength?: number;
  /**
   * Require uppercase letters.
   */
  useUpper?: boolean;
  /**
   * Require lowercase letters.
   */
  useLower?: boolean;
  /**
   * Require numbers.
   */
  useNumbers?: boolean;
  /**
   * Require special characters.
   */
  useSpecial?: boolean;
  /**
   * Minimum number of numeric digits.
   */
  minNumbers?: number;
  /**
   * Minimum number of special characters.
   */
  minSpecial?: number;
  /**
   * Minimum number of words (passphrase).
   */
  minNumberWords?: number;
  /**
   * Require the passphrase to capitalize each word.
   */
  capitalize?: boolean;
  /**
   * Require the passphrase to include a number.
   */
  includeNumber?: boolean;
}

/**
 * Configuration data for the Send Options policy.
 */
export interface SendOptionsPolicyData {
  /**
   * Whether members are prevented from hiding their email address from
   * Send recipients.
   */
  disableHideEmail?: boolean;
}

/**
 * Configures the email forwarding service to use.
 * For instructions on how to configure each service, see the documentation:
 * <https://bitwarden.com/help/generator/#username-types>
 */
export type ForwarderServiceType =
  | { addyIo: { api_token: string; domain: string; base_url: string } }
  | { duckDuckGo: { token: string } }
  | { firefox: { api_token: string } }
  | { fastmail: { api_token: string } }
  | { forwardEmail: { api_token: string; domain: string } }
  | { simpleLogin: { api_key: string; base_url: string } };

/**
 * Controls how `bw send edit` updates the auth on an existing Send.
 */
export type AuthEdit = { type: "preserve" } | { type: "set"; auth: SendAuthType };

/**
 * Counts of what an import submitted to the server, broken down by cipher type so the client can
 * render its per-type result table.
 */
export interface ImportSummary {
  ciphers: CipherTypeCount[];
  folders: number;
  collections: number;
}

/**
 * Credentials for getting a send access token using an email and OTP.
 */
export interface SendEmailOtpCredentials {
  /**
   * The email address to which the OTP will be sent.
   */
  email: string;
  /**
   * The one-time password (OTP) that the user has received via email.
   */
  otp: string;
}

/**
 * Credentials for sending an OTP to the user's email address.
 * This is used when the send requires email verification with an OTP.
 */
export interface SendEmailCredentials {
  /**
   * The email address to which the OTP will be sent.
   */
  email: string;
}

/**
 * Credentials for sending password secured access requests.
 * Clone auto implements the standard lib's Clone trait, allowing us to create copies of this
 * struct.
 */
export interface SendPasswordCredentials {
  /**
   * A Base64-encoded hash of the password protecting the send.
   */
  passwordHashB64: string;
}

/**
 * Current availability state for PIN-based unlock.
 */
export type PinUnlockStatus = "Available" | "NeedsUnlock" | "NotSet";

/**
 * Custom administrative permissions for an organization member with the
 * [`OrganizationUserType::Custom`] role.
 */
export interface Permissions {
  /**
   * Can view the organization's event logs.
   */
  accessEventLogs: boolean;
  /**
   * Can import and export organization vault data.
   */
  accessImportExport: boolean;
  /**
   * Can access organization reports.
   */
  accessReports: boolean;
  /**
   * Can create new collections.
   */
  createNewCollections: boolean;
  /**
   * Can edit any collection, including those they are not assigned to.
   */
  editAnyCollection: boolean;
  /**
   * Can delete any collection, including those they are not assigned to.
   */
  deleteAnyCollection: boolean;
  /**
   * Can manage groups within the organization.
   */
  manageGroups: boolean;
  /**
   * Can manage SSO configuration.
   */
  manageSso: boolean;
  /**
   * Can manage organization policies.
   */
  managePolicies: boolean;
  /**
   * Can manage organization members.
   */
  manageUsers: boolean;
  /**
   * Can manage the account recovery (password reset) feature.
   */
  manageResetPassword: boolean;
  /**
   * Can manage SCIM (System for Cross-domain Identity Management) configuration.
   */
  manageScim: boolean;
  /**
   * Can manage access rules in Privileged Controls.
   */
  manageAccessRules: boolean;
  /**
   * Can manage password rotation in Privileged Controls.
   */
  manageRotation: boolean;
}

/**
 * Decrypted file metadata of a file send.
 */
export interface SendAccessFileView {
  /**
   * The file ID
   */
  id: string | undefined;
  /**
   * The decrypted file name
   */
  fileName: string | undefined;
  /**
   * File size in bytes as a string
   */
  size: string | undefined;
  /**
   * Human-readable size (e.g. "4.2 KB")
   */
  sizeName: string | undefined;
}

/**
 * Decrypted item metadata of an item send.
 */
export interface SendAccessItemView {
  /**
   * The decrypted Cipher data
   */
  data: CipherView | undefined;
  /**
   * Unencrypted metadata that travels alongside the item data
   */
  metadata: SendItemMetadataView;
}

/**
 * Decrypted text content of a text send.
 */
export interface SendAccessTextView {
  /**
   * The decrypted text content
   */
  text: string | undefined;
  /**
   * Whether to hide the text by default
   */
  hidden: boolean;
}

/**
 * Describes the source of an incoming IPC message with per-variant metadata.
 *
 * `Source` mirrors [`Endpoint`] but carries additional context about the sender
 * that the application layer needs for security decisions (e.g., checking `origin`
 * for web sources). Use [`From<Source> for Endpoint`] to convert a source into an
 * addressable endpoint (dropping the metadata).
 */
export type Source =
  | { Web: { tab_id: number; document_id: string; origin: string } }
  | { BrowserForeground: { id: number } }
  | { BrowserBackground: { id: HostId } }
  | { Cli: { id: HostId } }
  | "DesktopRenderer"
  | "DesktopMain";

/**
 * Destination options for a vault import.
 *
 * `organization_id` selects the destination: `None` imports into the user's personal vault (groups
 * become personal folders), `Some` imports into that organization (ciphers are encrypted with the
 * org key). `target_folder` (personal) and `target_collection` (organization) nest the import
 * under an existing destination, mirroring the client's import-target behavior; each carries both
 * its id and name together so a half-specified target can't be expressed. `restricted_types` are
 * dropped before submission.
 */
export interface ImportOptions {
  organization_id: OrganizationId | undefined;
  target_folder: ImportTargetFolder | undefined;
  target_collection: ImportTargetCollection | undefined;
  restricted_types: CipherType[];
}

/**
 * Device information for login requests.
 * This is common across all login mechanisms and describes the device
 * making the authentication request.
 */
export interface LoginDeviceRequest {
  /**
   * The type of device making the login request
   * Note: today, we already have the DeviceType on the ApiConfigurations
   * but we do not have the other device fields so we will accept the device data at login time
   * for now. In the future, we might refactor the unauthN client to instantiate with full
   * device info which would deprecate this struct. However, using the device_type here
   * allows us to avoid any timing issues in scenarios where the device type could change
   * between client instantiation and login (unlikely but possible).
   */
  deviceType: DeviceType;
  /**
   * Unique identifier for the device
   */
  deviceIdentifier: string;
  /**
   * Human-readable name of the device
   */
  deviceName: string;
  /**
   * Push notification token for the device (only for mobile devices)
   */
  devicePushToken: string | undefined;
}

/**
 * Encrypted cipher, as stored and synced.
 *
 * # Encryption-format internal fields
 *
 * Only metadata fields (ids, `key`, `type`, flags, permissions, dates, `attachments`,
 * `local_data`) are stable to read. Fields marked "encryption-format internal" depend on the
 * encryption format and must not be read or filtered on by clients:
 * - Legacy field-level format: each field is individually encrypted.
 * - Blob format: these fields are `None`; all sensitive data is sealed in `data`.
 *
 * Decrypt to [`CipherView`] or [`CipherListView`] to inspect item contents (e.g. whether a
 * login has a TOTP or passkey).
 */
export interface Cipher {
  id?: CipherId;
  organizationId?: OrganizationId;
  folderId?: FolderId;
  collectionIds: CollectionId[];
  /**
   * Per-cipher key, wrapped under the owning user or organization key, that protects the
   * cipher's fields. Always set on ciphers the SDK encrypts; `None` only on legacy
   * ciphers that predates per-cipher keys.
   */
  key?: EncString;
  /**
   * Encrypted item name. `None` for blob-encrypted ciphers, where the name lives inside
   * the sealed `data` blob; required on the legacy field-level format.
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  name?: EncString;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  notes?: EncString;
  type: CipherType;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  login?: Login;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  identity?: Identity;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  card?: Card;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  secureNote?: SecureNote;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  sshKey?: SshKey;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  bankAccount?: BankAccount;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  driversLicense?: DriversLicense;
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  passport?: Passport;
  favorite: boolean;
  reprompt: CipherRepromptType;
  organizationUseTotp: boolean;
  edit: boolean;
  permissions?: CipherPermissions;
  viewPassword: boolean;
  localData?: LocalData;
  attachments?: Attachment[];
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  fields?: Field[];
  /**
   * Encryption-format internal, not public API. See [`Cipher`].
   */
  passwordHistory?: PasswordHistory[];
  creationDate: DateTime<Utc>;
  deletedDate?: DateTime<Utc>;
  revisionDate: DateTime<Utc>;
  archivedDate?: DateTime<Utc>;
  /**
   * Sealed blob holding all sensitive data in the blob format; `None` on the legacy format.
   * Opaque, not public API. See [`Cipher`].
   */
  data?: string;
  /**
   * Raw JSON envelope for a server-restricted (PAM-gated) cipher: only contains a sub-set of
   * non sensitive fields, all other fields are withheld by the server. Its presence marks the
   * cipher restricted; the decrypt path parses only these allowlisted fields and produces a
   * view with `partial = true`, never reading the secret payloads.
   */
  partialData?: string;
}

/**
 * Encrypted file metadata of a file send.
 */
export interface SendAccessFileResponse {
  /**
   * The file ID
   */
  id: string | undefined;
  /**
   * Encrypted file name
   */
  fileName: string | undefined;
  /**
   * File size in bytes as a string
   */
  size: string | undefined;
  /**
   * Human-readable size (e.g. "4.2 KB")
   */
  sizeName: string | undefined;
}

/**
 * Encrypted item metadata of an item send.
 */
export interface SendAccessItemResponse {
  /**
   * The version of encryption used to encrypt the item data
   */
  encryptionVersion: SendEncryptionType | undefined;
  /**
   * The encrypted item data
   */
  data: string | undefined;
  /**
   * Partially encrypted item metadata
   */
  metadata: SendAccessItemMetadataResponse;
}

/**
 * Encrypted metadata of an Item Send
 */
export interface SendItemMetadata {
  /**
   * Id of the vault item being sent
   */
  itemId: CipherId;
  /**
   * The name of the folder the vault item being sent belongs to
   */
  folderName: EncString | undefined;
  /**
   * The name of the collections the vault item being sent belongs to
   */
  collectionNames: EncString[] | undefined;
  /**
   * The name of the organization the vault item being sent belongs to
   */
  organizationName: string | undefined;
  /**
   * The date the vault item being sent was created
   */
  creationDate: DateTime<Utc> | undefined;
  /**
   * The date the vault item being sent was last edited
   */
  revisionDate: DateTime<Utc> | undefined;
}

/**
 * Encrypted text content of a text send.
 */
export interface SendAccessTextResponse {
  /**
   * Encrypted text content
   */
  text: string | undefined;
  /**
   * Whether to hide the text by default
   */
  hidden: boolean;
}

/**
 * Error returned by [`IpcClient::send`](crate::IpcClient::send).
 */
export type SendError = "Unreachable" | { Other: string };

/**
 * Every WebAuthn PRF credential the account can unlock with.
 */
export interface WebAuthnPrfUnlockData {
  /**
   * The credentials, in the order the server reported them.
   */
  options: WebAuthnPrfUnlockOption[];
}

/**
 * Families sponsorship state for the current user in an organization.
 */
export interface FamilySponsorship {
  /**
   * Whether the organization can sponsor a families plan for the current user. This can be
   * `true` while a sponsorship exists.
   */
  available: boolean;
  /**
   * The friendly name of the sponsorship, usually the recipient's email address.
   * Should never be None, but server validation is not strict enough to guarantee this.
   */
  friendlyName: string | undefined;
  /**
   * The date the sponsorship expires. `None` while the sponsorship has been offered but not
   * yet redeemed.
   */
  validUntil: DateTime<Utc> | undefined;
  /**
   * The date the sponsorship was last synced between a self-hosted instance and the cloud.
   */
  lastSyncDate: DateTime<Utc> | undefined;
  /**
   * Whether the sponsorship is scheduled for deletion.
   */
  toDelete: boolean | undefined;
  /**
   * Whether the sponsorship was initiated by an organization admin.
   */
  isAdminInitiated: boolean;
}

/**
 * File download URL data returned from a send file access call.
 */
export interface SendFileDownloadData {
  /**
   * The file ID
   */
  id: string | undefined;
  /**
   * The pre-signed download URL
   */
  url: string | undefined;
}

/**
 * File-based send content
 */
export interface SendFile {
  /**
   * The file's ID
   */
  id: string | undefined;
  /**
   * The encrypted file name
   */
  fileName: EncString;
  /**
   * The file size in bytes as a string
   */
  size: string | undefined;
  /**
   * Readable size, ex: "4.2 KB" or "1.43 GB"
   */
  sizeName: string | undefined;
}

/**
 * Holds both V1 and V2 user keys, each wrapped by the other.
 */
export interface V2UpgradeToken {
  /**
   * V1 user key encrypted with V2 key (Cose_Encrypt0_B64 format)
   */
  wrapped_user_key_1: EncString;
  /**
   * V2 user key encrypted with V1 key (Aes256Cbc_HmacSha256_B64 format)
   */
  wrapped_user_key_2: EncString;
}

/**
 * How a device enrollment ended.
 */
export type OnePasswordSsoEnrollmentResult = "Success" | "Canceled" | "Denied" | "Failed";

/**
 * How an account can sign in. An account may offer both.
 */
export interface SignInMethods {
  /**
   * With the master password and Secret Key.
   */
  password: boolean;
  /**
   * With single sign-on through the account's identity provider.
   */
  sso: boolean;
}

/**
 * IPC destination/source endpoint for SDK clients.
 *
 * Endpoints are categorized by their role in the connection topology:
 * - **Host endpoints** ([`HostId`]): Connection hubs that can be addressed relationally or
 *   specifically. ([`BrowserBackground`](Endpoint::BrowserBackground), [`Cli`](Endpoint::Cli))
 * - **Leaf endpoints**: Addressed by transport-assigned IDs. ([`Web`](Endpoint::Web),
 *   [`BrowserForeground`](Endpoint::BrowserForeground))
 * - **Singleton endpoints**: Exactly one instance globally, no ID needed.
 *   ([`DesktopMain`](Endpoint::DesktopMain), [`DesktopRenderer`](Endpoint::DesktopRenderer))
 */
export type Endpoint =
  | { Web: { tab_id: number; document_id: string } }
  | { BrowserForeground: { id: number } }
  | { BrowserBackground: { id: HostId } }
  | { Cli: { id: HostId } }
  | "DesktopRenderer"
  | "DesktopMain";

/**
 * Identifies a host endpoint, one that manages connections for other endpoints.
 *
 * Host endpoints can be addressed relationally (when the sender has a direct connection
 * and there is only one from their perspective) or by a specific transport-assigned ID
 * (when distinguishing between multiple instances).
 */
export type HostId = "Own" | { Id: number };

/**
 * Invalid grant errors - typically due to invalid credentials.
 */
export type SendAccessTokenInvalidGrantError =
  "send_id_invalid" | "password_hash_b64_invalid" | "unknown";

/**
 * Invalid request errors - typically due to missing parameters.
 */
export type SendAccessTokenInvalidRequestError =
  | "send_id_required"
  | "password_hash_b64_required"
  | "email_required"
  | "email_and_otp_required"
  | "unknown";

/**
 * Item-based send content
 */
export interface SendItem {
  encryptionVersion: SendEncryptionType;
  /**
   * Opaque sealed cipher blob, see [`CipherView::seal_blob_for_item_sends`].
   */
  data: string;
  /**
   * Partially encrypted metadata used to display item information that is
   * not stored directly on the CipherView (e.g. folder/collection names)
   */
  metadata: SendItemMetadata;
}

/**
 * Key Derivation Function for TermiVault Account
 *
 * In TermiVault accounts can use multiple KDFs to derive their master key from their password. This
 * Enum represents all the possible KDFs.
 */
export type Kdf =
  | { pBKDF2: { iterations: NonZeroU32 } }
  | { argon2id: { iterations: NonZeroU32; memory: NonZeroU32; parallelism: NonZeroU32 } };

/**
 * Login cipher data needed for risk evaluation.
 */
export interface CipherLoginDetails {
  /**
   * Cipher ID to identify which cipher in results.
   */
  id: CipherId;
  /**
   * The decrypted password to evaluate.
   */
  password: string;
  /**
   * Username or email (login ciphers only have one field).
   */
  username: string | undefined;
}

/**
 * Metadata for opening a new attachment slot on the server.
 *
 * The caller pre-encrypts the key, file name, and contents; the SDK only opens the slot and
 * the caller uploads. See `upgrade_attachment` for the alternative where the SDK owns the
 * encryption and upload.
 */
export interface CreateAttachmentRequest {
  /**
   * Encrypted attachment key.
   */
  key: EncString;
  /**
   * Encrypted file name.
   */
  fileName: EncString;
  /**
   * Encrypted file size in byte
   */
  fileSize: number;
  /**
   * Cipher revision date
   */
  lastKnownRevisionDate: DateTime<Utc>;
}

/**
 * Minimal BankAccountView only including the needed details for list views
 */
export interface BankAccountListView {
  /**
   * The account number of the bank account.
   */
  accountNumber?: string;
  /**
   * The type of the bank account, e.g. Checking, Savings, etc.
   */
  accountType?: string;
}

/**
 * Minimal CardView only including the needed details for list views
 */
export interface CardListView {
  /**
   * The brand of the card, e.g. Visa, Mastercard, etc.
   */
  brand?: string;
}

/**
 * Minimal field view for list/search operations.
 * Contains only the fields needed for search indexing.
 */
export interface FieldListView {
  /**
   * Only populated if the field has a name.
   */
  name?: string;
  /**
   * Only populated for [FieldType::Text] fields.
   */
  value?: string;
  /**
   * The field type.
   */
  type: FieldType;
}

/**
 * NewType wrapper for `CipherId`
 */
export type CipherId = Tagged<Uuid, "CipherId">;

/**
 * NewType wrapper for `CollectionId`
 */
export type CollectionId = Tagged<Uuid, "CollectionId">;

/**
 * NewType wrapper for `EmergencyAccessId`
 */
export type EmergencyAccessId = Tagged<Uuid, "EmergencyAccessId">;

/**
 * NewType wrapper for `FolderId`
 */
export type FolderId = Tagged<Uuid, "FolderId">;

/**
 * NewType wrapper for `OrganizationId`
 */
export type OrganizationId = Tagged<Uuid, "OrganizationId">;

/**
 * NewType wrapper for `OrganizationUserId`
 */
export type OrganizationUserId = Tagged<Uuid, "OrganizationUserId">;

/**
 * NewType wrapper for `PolicyId`
 */
export type PolicyId = Tagged<Uuid, "PolicyId">;

/**
 * NewType wrapper for `ProviderId`
 */
export type ProviderId = Tagged<Uuid, "ProviderId">;

/**
 * NewType wrapper for `SendId`
 */
export type SendId = Tagged<Uuid, "SendId">;

/**
 * NewType wrapper for `UserId`
 */
export type UserId = Tagged<Uuid, "UserId">;

/**
 * Number of imported ciphers of a given type.
 */
export interface CipherTypeCount {
  type: CipherType;
  count: number;
}

/**
 * One of the domains 1Password serves accounts on, as offered in its sign-in form.
 *
 * The first three are regions, each storing its accounts in a different jurisdiction; an account
 * belongs to exactly one of them. Enterprise accounts sit on their own domain instead.
 *
 * See <https://support.1password.com/regions/>.
 */
export type SignInDomain = "Global" | "Europe" | "Canada" | "Enterprise";

/**
 * Open-organization-invite data to include on the register-finish payload.
 */
export interface RegistrationFinishOpenOrgInviteData {
  /**
   * The organization the registrant is joining via the open invite link.
   */
  organization_id: OrganizationId;
  /**
   * The bearer code from the shared invite URL. Must be a UUID.
   */
  code: string;
}

/**
 * Options for configuring risk computation.
 */
export interface CipherRiskOptions {
  /**
   * Pre-computed password reuse map (password → count).
   * If provided, enables reuse detection across ciphers.
   */
  passwordMap?: PasswordReuseMap | undefined;
  /**
   * Whether to check passwords against Have I Been Pwned API.
   * When true, makes network requests to check for exposed passwords.
   */
  checkExposed?: boolean;
  /**
   * Optional HIBP API base URL override. When None, uses the production HIBP URL.
   * Can be used for testing or alternative password breach checking services.
   */
  hibpBaseUrl?: string | undefined;
}

/**
 * Organization membership details from the user's profile sync.
 *
 * Contains the full set of entitlements, plan features, and metadata for a single
 * organization that the current user belongs to.
 */
export interface ProfileOrganization {
  /**
   * Identity of the organization.
   */
  details: OrganizationDetails;
  /**
   * The organization's plan or license: tier, limits, and feature entitlements.
   */
  plan: OrganizationPlan;
  /**
   * The current user's relationship to the organization.
   */
  membership: OrganizationMembership;
  /**
   * Admin-configured collection management settings.
   */
  collectionManagement: CollectionManagementSettings;
  /**
   * The provider managing this organization, if any.
   */
  provider: OrganizationProvider | undefined;
  /**
   * The organization's SSO and Key Connector settings.
   */
  sso: SsoSettings;
  /**
   * Families sponsorship state for the current user.
   */
  familySponsorship: FamilySponsorship;
}

/**
 * Passphrase generator request options.
 */
export interface PassphraseGeneratorRequest {
  /**
   * Number of words in the generated passphrase.
   * This value must be between 3 and 20.
   */
  numWords: number;
  /**
   * Character separator between words in the generated passphrase. The value cannot be empty.
   */
  wordSeparator: string;
  /**
   * When set to true, capitalize the first letter of each word in the generated passphrase.
   */
  capitalize: boolean;
  /**
   * When set to true, include a number at the end of one of the words in the generated
   * passphrase.
   */
  includeNumber: boolean;
}

/**
 * Password generator request options.
 */
export interface PasswordGeneratorRequest {
  /**
   * Include lowercase characters (a-z).
   */
  lowercase: boolean;
  /**
   * Include uppercase characters (A-Z).
   */
  uppercase: boolean;
  /**
   * Include numbers (0-9).
   */
  numbers: boolean;
  /**
   * Include special characters: ! @ # $ % ^ & *
   */
  special: boolean;
  /**
   * The length of the generated password.
   * Note that the password length must be greater than the sum of all the minimums.
   */
  length: number;
  /**
   * When set to true, the generated password will not contain ambiguous characters.
   * The ambiguous characters are: I, O, l, 0, 1
   */
  avoidAmbiguous: boolean;
  /**
   * The minimum number of lowercase characters in the generated password.
   * When set, the value must be between 1 and 9. This value is ignored if lowercase is false.
   */
  minLowercase: number | undefined;
  /**
   * The minimum number of uppercase characters in the generated password.
   * When set, the value must be between 1 and 9. This value is ignored if uppercase is false.
   */
  minUppercase: number | undefined;
  /**
   * The minimum number of numbers in the generated password.
   * When set, the value must be between 1 and 9. This value is ignored if numbers is false.
   */
  minNumber: number | undefined;
  /**
   * The minimum number of special characters in the generated password.
   * When set, the value must be between 1 and 9. This value is ignored if special is false.
   */
  minSpecial: number | undefined;
  /**
   * Custom characters that must each be available to the generator and from which at least
   * one character is guaranteed to appear in the output. Each character of the string is
   * treated as a member of the custom required set. Non-ASCII-printable characters are
   * silently dropped during validation.
   *
   * This is primarily used by the HTML `passwordrules` parser to honor custom required
   * character classes (e.g. `required: [!#$]`).
   */
  customRequiredChars?: string;
  /**
   * Custom characters that are added to the overall pool of allowed characters, but are not
   * required to appear. Each character of the string is treated as a member of the custom
   * allowed set. Non-ASCII-printable characters are silently dropped during validation.
   *
   * This is primarily used by the HTML `passwordrules` parser to honor custom allowed
   * character classes (e.g. `allowed: [-_.]`).
   */
  customAllowedChars?: string;
  /**
   * The maximum number of consecutive identical characters allowed in the generated password,
   * as expressed by the HTML `passwordrules` `max-consecutive` property. `None` disables
   * the check; `Some(0)` is invalid and rejected at request validation. Enforced via
   * re-shuffle with a single-pass repair fallback for degenerate pool sizes.
   */
  maxConsecutive?: number;
}

/**
 * Password reuse map wrapper for WASM compatibility.
 */
export type PasswordReuseMap = Record<string, number>;

/**
 * Pin unlock can be configured to use one of two modes. Before-first-unlock and
 * after-first-unlock. In AFU mode, the PIN is available only after unlocking once with the master
 * password or another unlock method. In BFU mode, PIN unlock is available right after app start.
 * For this, the PIN-encrypted vault key is stored on disk.
 */
export type PinLockType = "BeforeFirstUnlock" | "AfterFirstUnlock";

/**
 * Plaintext open-organization-invite payload. Passed into
 * [`crate::registration::registration_client::RegistrationClient::seal_open_org_invite_data`] to
 * seal to be used in the registration email verification link, and returned by
 * [`crate::registration::registration_client::RegistrationClient::unseal_open_org_invite_data`]
 * for the acceptance flow.
 */
export interface OpenOrgInvite {
  /**
   * The organization the registrant is joining.
   */
  organizationId: string;
  /**
   * The public invite link code carried in the shared invite URL.
   */
  inviteLinkCode: string;
  /**
   * The invite secret associated with the invite link.
   */
  inviteSecret: string;
}

/**
 * Plaintext view of a [`SendAccessResponse`], produced by
 * [`SendAccessKey::decrypt_response`].
 *
 * Mirrors the legacy CLI's `SendAccessResponse` output shape (`apps/cli`) so that a
 * JSON dump of a received send stays recognizable to existing scripts, with two additions:
 * `expirationDate` and `creatorIdentifier` are already present on the raw
 * `SendAccessResponse` the server returns, but the legacy CLI's output shape drops them.
 *
 * `text`/`file` are kept as independent `Option`s rather than collapsed into an enum with
 * associated data: `type_` is `Option<SendType>` on the wire and an unrecognized or absent
 * discriminant must still round-trip (both the legacy CLI and `bw receive` fall back to
 * dumping whatever the server returned), which a total enum could not represent.
 */
export interface SendAccessView {
  /**
   * The send access ID
   */
  id: string | undefined;
  /**
   * The send type.
   */
  type: SendType | undefined;
  /**
   * The decrypted send name. `None` when the send has no name, which is not an error —
   * a nameless text send still has printable content.
   */
  name: string | undefined;
  /**
   * Decrypted text content (if type is Text)
   */
  text: SendAccessTextView | undefined;
  /**
   * Decrypted file metadata (if type is File)
   */
  file: SendAccessFileView | undefined;
  /**
   * Decrypted item content (if type is Item)
   */
  data: SendAccessItemView | undefined;
  /**
   * When the send expires.
   */
  expirationDate: DateTime<Utc> | undefined;
  /**
   * The creator's identifier (email), if not hidden
   */
  creatorIdentifier: string | undefined;
}

/**
 * Public SDK request model for logging in via password
 */
export interface PasswordLoginRequest {
  /**
   * Common login request fields
   */
  loginRequest: LoginRequest;
  /**
   * User's email address
   */
  email: string;
  /**
   * User's master password
   */
  password: string;
  /**
   * Prelogin data required for password authentication
   * (e.g., KDF configuration for deriving the master key)
   */
  preloginResponse: PasswordPreloginResponse;
}

/**
 * RPC response for [`UnlockBiometricsRequest`]. `user_key` is `None` if the
 * biometric prompt was canceled or otherwise failed on the responding device.
 */
export interface UnlockBiometricsResponse {
  /**
   * The unlocked user's symmetric key, if the unlock succeeded.
   */
  user_key?: SymmetricKey;
}

/**
 * Records when the user first became eligible for v2 encrypted migrations.
 */
export type V2EncryptedMigrationsGracePeriodStart = DateTime<Utc>;

/**
 * Represents errors that can occur when requesting a send access token.
 * It includes expected and unexpected API errors.
 */
export type SendAccessTokenError =
  | { kind: "unexpected"; data: UnexpectedIdentityError }
  | { kind: "expected"; data: SendAccessTokenApiErrorResponse };

/**
 * Represents the data required to authenticate with the master password.
 */
export interface MasterPasswordAuthenticationData {
  kdf: Kdf;
  salt: string;
  masterPasswordAuthenticationHash: B64;
}

/**
 * Represents the data required to unlock with the master password.
 */
export interface MasterPasswordUnlockData {
  /**
   * The key derivation function used to derive the master key
   */
  kdf: Kdf;
  /**
   * The master key wrapped user key
   */
  masterKeyWrappedUserKey: EncString;
  /**
   * The salt used in the KDF, typically the user's email
   */
  salt: string;
  /**
   * When present, this asserts what key is contained in the
   * `master_key_wrapped_user_key`.
   */
  containedKeyId?: KeyId;
}

/**
 * Represents the inner data of a cipher view.
 */
export type CipherViewType =
  | { login: LoginView }
  | { card: CardView }
  | { identity: IdentityView }
  | { secureNote: SecureNoteView }
  | { sshKey: SshKeyView }
  | { bankAccount: BankAccountView }
  | { passport: PassportView }
  | { driversLicense: DriversLicenseView };

/**
 * Represents the local user data key, wrapped by user key.
 * This key is used to encrypt local user data (e.g., password generator history).
 */
export interface LocalUserDataKeyState {
  wrapped_key: EncString;
}

/**
 * Represents the possible, expected errors that can occur when requesting a send access token.
 */
export type SendAccessTokenApiErrorResponse =
  | {
      error: "invalid_request";
      error_description?: string;
      send_access_error_type?: SendAccessTokenInvalidRequestError;
    }
  | {
      error: "invalid_grant";
      error_description?: string;
      send_access_error_type?: SendAccessTokenInvalidGrantError;
    }
  | { error: "invalid_client"; error_description?: string }
  | { error: "unauthorized_client"; error_description?: string }
  | { error: "unsupported_grant_type"; error_description?: string }
  | { error: "invalid_scope"; error_description?: string }
  | { error: "invalid_target"; error_description?: string };

/**
 * Represents the request to initialize the user's organizational cryptographic state.
 */
export interface InitOrgCryptoRequest {
  /**
   * The encryption keys for all the organizations the user is a part of
   */
  organizationKeys: Map<OrganizationId, UnsignedSharedKey>;
}

/**
 * Represents the result of decrypting a list of ciphers.
 *
 * This struct contains two vectors: `successes` and `failures`.
 * `successes` contains the decrypted `CipherListView` objects,
 * while `failures` contains the original `Cipher` objects that failed to decrypt.
 */
export interface DecryptCipherListResult {
  /**
   * The decrypted `CipherListView` objects.
   */
  successes: CipherListView[];
  /**
   * The original `Cipher` objects that failed to decrypt.
   */
  failures: Cipher[];
}

/**
 * Represents the result of decrypting a list of ciphers.
 *
 * This struct contains two vectors: `successes` and `failures`.
 * `successes` contains the decrypted `CipherView` objects,
 * while `failures` contains the original `Cipher` objects that failed to decrypt.
 */
export interface DecryptCipherResult {
  /**
   * The decrypted `CipherView` objects.
   */
  successes: CipherView[];
  /**
   * The original `Cipher` objects that failed to decrypt.
   */
  failures: Cipher[];
}

/**
 * Represents the result of decrypting a list of collections.
 *
 * This struct contains two vectors: `successes` and `failures`.
 * `successes` contains the decrypted `CollectionView` objects,
 * while `failures` contains the original `Collection` objects that failed to decrypt.
 */
export interface DecryptCollectionListResult {
  /**
   * The decrypted `CollectionView` objects.
   */
  successes: CollectionView[];
  /**
   * The original `Collection` objects that failed to decrypt.
   */
  failures: Collection[];
}

/**
 * Represents the result of fetching and decrypting all ciphers for an organization.
 *
 * Contains the encrypted ciphers from the API alongside their decrypted list views.
 */
export interface ListOrganizationCiphersResult {
  /**
   * All encrypted ciphers returned from the API.
   */
  ciphers: Cipher[];
  /**
   * Successfully decrypted `CipherListView` objects.
   */
  listViews: CipherListView[];
}

/**
 * Request for deriving a pin protected user key
 */
export interface DerivePinKeyResponse {
  /**
   * [UserKey][bitwarden_crypto::UserKey] protected by PIN
   */
  pinProtectedUserKey: EncString;
  /**
   * PIN protected by [UserKey][bitwarden_crypto::UserKey]
   */
  encryptedPin: EncString;
}

/**
 * Request for deriving a pin protected user key
 */
export interface EnrollPinResponse {
  /**
   * [UserKey][bitwarden_crypto::UserKey] protected by PIN
   */
  pinProtectedUserKeyEnvelope: PasswordProtectedKeyEnvelope;
  /**
   * PIN protected by [UserKey][bitwarden_crypto::UserKey]
   */
  userKeyEncryptedPin: EncString;
}

/**
 * Request for migrating an account from password to key connector.
 */
export interface DeriveKeyConnectorRequest {
  /**
   * Encrypted user key, used to validate the master key
   */
  userKeyEncrypted: EncString;
  /**
   * The user's master password
   */
  password: string;
  /**
   * The KDF parameters used to derive the master key
   */
  kdf: Kdf;
  /**
   * The user's email address
   */
  email: string;
}

/**
 * Request model for creating a new Send.
 */
export interface SendAddRequest {
  /**
   * The name of the Send.
   */
  name: string;
  /**
   * Optional notes visible to the sender.
   */
  notes: string | undefined;
  /**
   * The type and content of the Send.
   */
  viewType: SendViewType;
  /**
   * Maximum number of times the Send can be accessed.
   */
  maxAccessCount: number | undefined;
  /**
   * Whether the Send is disabled and cannot be accessed.
   */
  disabled: boolean;
  /**
   * Whether to hide the sender's email from recipients.
   */
  hideEmail: boolean;
  /**
   * Date and time when the Send will be permanently deleted.
   */
  deletionDate: DateTime<Utc>;
  /**
   * Optional date and time when the Send expires and can no longer be accessed.
   */
  expirationDate: DateTime<Utc> | undefined;
  /**
   * Authentication method for accessing this Send.
   */
  auth: SendAuthType;
}

/**
 * Request model for editing an existing Send.
 */
export interface SendEditRequest {
  /**
   * The name of the Send.
   */
  name: string;
  /**
   * Optional notes visible to the sender.
   */
  notes: string | undefined;
  /**
   * The type and content of the Send.
   */
  viewType: SendViewType;
  /**
   * Maximum number of times the Send can be accessed.
   */
  maxAccessCount: number | undefined;
  /**
   * Whether the Send is disabled and cannot be accessed.
   */
  disabled: boolean;
  /**
   * Whether to hide the sender's email from recipients.
   */
  hideEmail: boolean;
  /**
   * Date and time when the Send will be permanently deleted.
   */
  deletionDate: DateTime<Utc>;
  /**
   * Optional date and time when the Send expires and can no longer be accessed.
   */
  expirationDate: DateTime<Utc> | undefined;
  /**
   * Authentication for accessing this Send. Use `AuthEdit::Preserve` to keep the
   * existing auth on partial edits.
   */
  auth: AuthEdit;
}

/**
 * Request parameters for SSO JIT master password registration.
 */
export interface JitMasterPasswordRegistrationRequest {
  /**
   * Organization ID to enroll in
   */
  org_id: OrganizationId;
  /**
   * Organization's public key for encrypting the reset password key. This should be verified by
   * the client and not verifying may compromise the security of the user's account.
   */
  org_public_key: B64;
  /**
   * Organization SSO identifier
   */
  organization_sso_identifier: string;
  /**
   * User ID for the account being initialized
   */
  user_id: UserId;
  /**
   * Salt for master password hashing, usually email
   */
  salt: string;
  /**
   * Master password for the account
   */
  master_password: string;
  /**
   * Optional hint for the master password
   */
  master_password_hint: string | undefined;
  /**
   * Should enroll user into admin password reset
   */
  reset_password_enroll: boolean;
  /**
   * Whether the server moves the pending organization membership from Invited to Accepted and
   * the user is enrolled in admin account recovery. Send `false` for open-invite links so the
   * membership stays Invited and is Accepted by the client after successful registration.
   * This also skips account recovery enrollment, even when `reset_password_enroll` is `true`.
   * Defaults to `true` when not set. Only used when the
   * `pm-34429-invite-link-auto-confirm` flag is on.
   */
  accept_organization_invite?: boolean;
}

/**
 * Request parameters for TDE (Trusted Device Encryption) registration.
 */
export interface TdeRegistrationRequest {
  /**
   * Organization ID to enroll in
   */
  org_id: OrganizationId;
  /**
   * Organization's public key for encrypting the reset password key. This should be verified by
   * the client and not verifying may compromise the security of the user's account.
   */
  org_public_key: B64;
  /**
   * User ID for the account being initialized
   */
  user_id: UserId;
  /**
   * Device identifier for TDE enrollment
   */
  device_identifier: string;
  /**
   * Whether to trust this device for TDE
   */
  trust_device: boolean;
  /**
   * Whether the server moves the pending organization membership from Invited to Accepted and
   * enrolls the user in admin account recovery. Send `false` for open-invite links so the
   * membership stays Invited for later Admin Console checks. Defaults to `true` when not set.
   * Only used when the `pm-34429-invite-link-auto-confirm` flag is on.
   */
  accept_organization_invite?: boolean;
}

/**
 * Request parameters for master password registration
 */
export interface UserMasterPasswordRegistrationRequest {
  /**
   * Email for the account being initialized
   */
  email: string;
  /**
   * Salt for master password hashing
   */
  salt: string;
  /**
   * Master password for the account
   */
  master_password: string;
  /**
   * Optional hint for the master password
   */
  master_password_hint: string | undefined;
  /**
   * Optional token for email verification
   */
  email_verification_token: string | undefined;
  /**
   * Optional token for sales-assisted trial/registration
   */
  sales_assisted_token: string | undefined;
  /**
   * Optional organization user ID for organization invitations
   */
  organization_user_id: OrganizationId | undefined;
  /**
   * Optional direct organization invite token for joining an organization
   */
  org_invite_token: string | undefined;
  /**
   * Optional token for sponsored free family plan
   */
  org_sponsored_free_family_plan_token: string | undefined;
  /**
   * Optional token for accepting emergency access invitation
   */
  accept_emergency_access_invite_token: string | undefined;
  /**
   * Optional emergency access ID for accepting emergency access invitation
   */
  accept_emergency_access_id: UserId | undefined;
  /**
   * Optional provider invite token for joining as a provider
   */
  provider_invite_token: string | undefined;
  /**
   * Optional provider user ID for provider invitations
   */
  provider_user_id: UserId | undefined;
  /**
   * Optional open-organization-invite identifiers when finishing registration with an open
   * organization invite link in client state.
   */
  open_org_invite: RegistrationFinishOpenOrgInviteData | undefined;
}

/**
 * Request to add a cipher.
 */
export interface CipherCreateRequest {
  /**
   * Organization that will own the cipher, or `None` for the user's individual vault.
   */
  organizationId: OrganizationId | undefined;
  /**
   * Collections to add the cipher to. Only applies to organization ciphers.
   */
  collectionIds: CollectionId[];
  /**
   * Folder to place the cipher in, if any.
   */
  folderId: FolderId | undefined;
  /**
   * Display name of the cipher.
   */
  name: string;
  /**
   * Free-form notes.
   */
  notes: string | undefined;
  /**
   * Whether the cipher is marked as a favorite.
   */
  favorite: boolean;
  /**
   * Whether the user must re-enter their master password to view the cipher.
   */
  reprompt: CipherRepromptType;
  /**
   * Type of the cipher and its type-specific data.
   */
  type: CipherViewType;
  /**
   * Custom fields.
   */
  fields: FieldView[];
  /**
   * When the cipher was archived, or `None` if it is not archived.
   */
  archivedDate?: DateTime<Utc>;
}

/**
 * Request to add or edit a folder.
 */
export interface FolderAddEditRequest {
  /**
   * The new name of the folder.
   */
  name: string;
}

/**
 * Request to edit a cipher.
 */
export interface CipherEditRequest {
  /**
   * ID of the cipher to edit.
   */
  id: CipherId;
  /**
   * Organization that owns the cipher, or `None` for the user's individual vault.
   */
  organizationId: OrganizationId | undefined;
  /**
   * Folder to place the cipher in, if any.
   */
  folderId: FolderId | undefined;
  /**
   * Whether the cipher is marked as a favorite.
   */
  favorite: boolean;
  /**
   * Whether the user must re-enter their master password to view the cipher.
   */
  reprompt: CipherRepromptType;
  /**
   * Display name of the cipher.
   */
  name: string;
  /**
   * Free-form notes.
   */
  notes: string | undefined;
  /**
   * Custom fields.
   */
  fields: FieldView[];
  /**
   * Type of the cipher and its type-specific data.
   */
  type: CipherViewType;
  /**
   * Revision date of the cipher being edited, as last seen by the client.
   */
  revisionDate: DateTime<Utc>;
  /**
   * When the cipher was archived, or `None` if it is not archived.
   */
  archivedDate: DateTime<Utc> | undefined;
  /**
   * Attachments on the cipher.
   */
  attachments: AttachmentView[];
  /**
   * The cipher's own encryption key, if it has one.
   */
  key: SymmetricKey | undefined;
}

/**
 * Request to set server communication configuration for a hostname
 *
 * This is the input type for
 * [`ServerCommunicationConfigClient::set_communication_type`](crate::ServerCommunicationConfigClient::set_communication_type).
 * Unlike [`ServerCommunicationConfig`], this type does not include acquired cookies,
 * since cookies are managed separately via
 * [`ServerCommunicationConfigClient::acquire_cookie`](crate::ServerCommunicationConfigClient::acquire_cookie).
 */
export interface SetCommunicationTypeRequest {
  /**
   * Bootstrap configuration determining how to establish server communication
   */
  bootstrap: BootstrapConfigRequest;
}

/**
 * Request to update the subset of cipher fields that a user without edit
 * permissions is still allowed to change (`folder_id` and `favorite`).
 *
 * Backed by the `PUT /ciphers/{id}/partial` server endpoint, which authorizes
 * based on view (not edit) access.
 */
export interface CipherPartialEditRequest {
  /**
   * ID of the cipher to edit.
   */
  id: CipherId;
  /**
   * Folder to place the cipher in, if any.
   */
  folderId: FolderId | undefined;
  /**
   * Whether the cipher is marked as a favorite.
   */
  favorite: boolean;
}

/**
 * Response containing the data required before password-based authentication
 */
export interface PasswordPreloginResponse {
  /**
   * The Key Derivation Function (KDF) configuration for the user
   */
  kdf: Kdf;
  /**
   * The salt used in the KDF process
   */
  salt: string;
}

/**
 * Response from the `make_update_password` function
 */
export interface UpdatePasswordResponse {
  /**
   * Hash of the new password
   */
  passwordHash: B64;
  /**
   * User key, encrypted with the new password
   */
  newKey: EncString;
}

/**
 * Response from the `update_kdf` function
 *
 * Note: This is deprecated and will be removed after key-connector fully uses sdk
 */
export interface UpdateKdfResponse {
  /**
   * The authentication data for the new KDF setting
   */
  masterPasswordAuthenticationData: MasterPasswordAuthenticationData;
  /**
   * The unlock data for the new KDF setting
   */
  masterPasswordUnlockData: MasterPasswordUnlockData;
  /**
   * The authentication data for the KDF setting prior to the change
   */
  oldMasterPasswordAuthenticationData: MasterPasswordAuthenticationData;
}

/**
 * Response model for untrusted memberships, containing both organization and emergency access
 * memberships.
 */
export interface UntrustedMembershipsResponse {
  emergency_access_memberships: V1EmergencyAccessMembership[];
  organization_memberships: V1OrganizationMembership[];
}

/**
 * Result of JIT master password registration process.
 */
export interface JitMasterPasswordRegistrationResponse {
  /**
   * The account cryptographic state of the user
   */
  account_cryptographic_state: WrappedAccountCryptographicState;
  /**
   * The master password unlock data
   */
  master_password_unlock: MasterPasswordUnlockData;
  /**
   * The decrypted user key.
   */
  user_key: B64;
}

/**
 * Result of Key Connector registration process.
 */
export interface KeyConnectorRegistrationResult {
  /**
   * The account cryptographic state of the user.
   */
  account_cryptographic_state: WrappedAccountCryptographicState;
  /**
   * The key connector key used for unlocking.
   */
  key_connector_key: B64;
  /**
   * The encrypted user key, wrapped with the key connector key.
   */
  key_connector_key_wrapped_user_key: EncString;
  /**
   * The decrypted user key. This can be used to get the consuming client to an unlocked state.
   */
  user_key: B64;
}

/**
 * Result of TDE registration process.
 */
export interface TdeRegistrationResponse {
  /**
   * The account cryptographic state of the user
   */
  account_cryptographic_state: WrappedAccountCryptographicState;
  /**
   * The device key
   */
  device_key: B64;
  /**
   * The decrypted user key. This can be used to get the consuming client to an unlocked state.
   */
  user_key: B64;
}

/**
 * Result of a direct 1Password import, including source data that could not be imported.
 */
export interface OnePasswordImportSummary {
  imported: ImportSummary;
  skipped_vaults: SkippedVault[];
  skipped_items: SkippedItem[];
}

/**
 * Result of checking password exposure via HIBP API.
 */
export type ExposedPasswordResult =
  { type: "NotChecked" } | { type: "Found"; value: number } | { type: "Error"; value: string };

/**
 * Result of user master password registration process.
 */
export interface UserMasterPasswordRegistrationResponse {
  /**
   * The account cryptographic state of the user
   */
  account_cryptographic_state: WrappedAccountCryptographicState;
  /**
   * The master password unlock data
   */
  master_password_unlock: MasterPasswordUnlockData;
  /**
   * The decrypted user key. This can be used to get the consuming client to an unlocked state.
   */
  user_key: B64;
}

/**
 * Risk evaluation result for a single cipher.
 */
export interface CipherRiskResult {
  /**
   * Cipher ID matching the input CipherLoginDetails.
   */
  id: CipherId;
  /**
   * Password strength score from 0 (weakest) to 4 (strongest).
   * Calculated using zxcvbn with cipher-specific context.
   */
  password_strength: number;
  /**
   * Result of checking password exposure via HIBP API.
   * - `NotChecked`: check_exposed was false, or password was empty
   * - `Found(n)`: Successfully checked, found in n breaches
   * - `Error(msg)`: HIBP API request failed for this cipher with the given error message
   */
  exposed_result: ExposedPasswordResult;
  /**
   * Number of times this password appears in the provided password_map.
   * None if not found or if no password_map was provided.
   */
  reuse_count: number | undefined;
}

/**
 * SDK domain model for Key Connector user decryption option.
 */
export interface KeyConnectorUserDecryptionOption {
  /**
   * URL of the Key Connector server to use for decryption.
   */
  keyConnectorUrl: string;
}

/**
 * SDK domain model for Trusted Device user decryption option.
 */
export interface TrustedDeviceUserDecryptionOption {
  /**
   * Whether the user has admin approval for device login.
   */
  hasAdminApproval: boolean;
  /**
   * Whether the user has a device that can approve logins.
   */
  hasLoginApprovingDevice: boolean;
  /**
   * Whether the user has permission to manage password reset for other users.
   */
  hasManageResetPasswordPermission: boolean;
  /**
   * Whether the user is in TDE offboarding.
   */
  isTdeOffboarding: boolean;
  /**
   * The device key encrypted device private key. Only present if the device is trusted.
   */
  encryptedPrivateKey?: EncString;
  /**
   * The device private key encrypted user key. Only present if the device is trusted.
   */
  encryptedUserKey?: UnsignedSharedKey;
}

/**
 * SDK domain model for WebAuthn PRF user decryption option.
 */
export interface WebAuthnPrfUserDecryptionOption {
  /**
   * PRF key encrypted private key
   */
  encryptedPrivateKey: EncString;
  /**
   * Public Key encrypted user key
   */
  encryptedUserKey: UnsignedSharedKey;
  /**
   * Credential ID for this WebAuthn PRF credential.
   * TODO: PM-32163 - can remove `Option<T>` after 3 releases from server v2026.1.1
   */
  credentialId: string | undefined;
  /**
   * Transport methods available for this credential (e.g., "usb", "nfc", "ble", "internal",
   * "hybrid").
   * TODO: PM-32163 - can remove `Option<T>` after 3 releases from server v2026.1.1
   */
  transports: string[] | undefined;
}

/**
 * SDK domain model for user decryption options.
 * Provides the various methods available to unlock a user's vault.
 */
export interface UserDecryptionOptionsResponse {
  /**
   * Master password unlock option. None if user doesn't have a master password.
   */
  masterPasswordUnlock?: MasterPasswordUnlockData;
  /**
   * Trusted Device decryption option.
   */
  trustedDeviceOption?: TrustedDeviceUserDecryptionOption;
  /**
   * Key Connector decryption option.
   * Mutually exclusive with Trusted Device option.
   */
  keyConnectorOption?: KeyConnectorUserDecryptionOption;
  /**
   * WebAuthn PRF decryption option.
   */
  webauthnPrfOption?: WebAuthnPrfUserDecryptionOption;
}

/**
 * SDK response model for a successful login.
 * This is the model that will be exposed to consuming applications.
 */
export interface LoginSuccessResponse {
  /**
   * The access token string.
   */
  accessToken: string;
  /**
   * The duration in seconds until the token expires.
   */
  expiresIn: number;
  /**
   * The timestamp in milliseconds when the token expires.
   * We calculate this for more convenient token expiration handling.
   */
  expiresAt: number;
  /**
   * The scope of the access token.
   * OAuth 2.0 RFC reference: <https://datatracker.ietf.org/doc/html/rfc6749#section-3.3>
   */
  scope: string;
  /**
   * The type of the token.
   * This will be "Bearer" for send access tokens.
   * OAuth 2.0 RFC reference: <https://datatracker.ietf.org/doc/html/rfc6749#section-7.1>
   */
  tokenType: string;
  /**
   * The optional refresh token string.
   * This token can be used to obtain new access tokens when the current one expires.
   */
  refreshToken: string | undefined;
  /**
   * The user key wrapped user private key.
   * Note: previously known as "private_key".
   */
  userKeyWrappedUserPrivateKey: string | undefined;
  /**
   * Two-factor authentication token for future requests.
   */
  twoFactorToken: string | undefined;
  /**
   * Indicates whether an admin has reset the user's master password,
   * requiring them to set a new password upon next login.
   */
  forcePasswordReset: boolean | undefined;
  /**
   * Indicates whether the user uses Key Connector and if the client should have a locally
   * configured Key Connector URL in their environment.
   * Note: This is currently only applicable for client_credential grant type logins and
   * is only expected to be relevant for the CLI
   */
  apiUseKeyConnector: boolean | undefined;
  /**
   * The user's decryption options for unlocking their vault.
   */
  userDecryptionOptions: UserDecryptionOptionsResponse;
  /**
   * If the user is subject to an organization master password policy,
   * this field contains the requirements of that policy.
   */
  masterPasswordPolicy: MasterPasswordPolicyData | undefined;
  /**
   * The user's account cryptographic keys (wrapped with the user key).
   */
  wrappedAccountCryptoState: WrappedAccountCryptographicState | undefined;
}

/**
 * SSO cookie vendor configuration
 *
 * This configuration is provided by the server.
 */
export interface SsoCookieVendorConfig {
  /**
   * Identity provider login URL for browser redirect during bootstrap
   */
  idpLoginUrl: string | undefined;
  /**
   * Cookie name (base name, without shard suffix)
   */
  cookieName: string;
  /**
   * Cookie domain for validation
   */
  cookieDomain: string;
  /**
   * Vault URL for cookie acquisition redirect
   *
   * This is the full vault URL (scheme + host + port) where the browser
   * should be redirected for SSO cookie acquisition.
   */
  vaultUrl: string;
  /**
   * Acquired cookies
   *
   * For sharded cookies, this contains multiple entries with names like
   * `AWSELBAuthSessionCookie-0`, `AWSELBAuthSessionCookie-1`, etc.
   * For unsharded cookies, this contains a single entry with the base name.
   */
  cookieValue: AcquiredCookie[] | undefined;
}

/**
 * SSO cookie vendor configuration for [`SetCommunicationTypeRequest`]
 *
 * Contains the server-provided configuration fields without acquired cookies.
 */
export interface SsoCookieVendorConfigRequest {
  /**
   * Identity provider login URL for browser redirect during bootstrap
   */
  idpLoginUrl: string | undefined;
  /**
   * Cookie name (base name, without shard suffix)
   */
  cookieName: string;
  /**
   * Cookie domain for validation
   */
  cookieDomain: string;
  /**
   * Vault URL for cookie acquisition redirect
   *
   * This is the full vault URL (scheme + host + port) where the browser
   * should be redirected for SSO cookie acquisition.
   */
  vaultUrl: string;
}

/**
 * SSO details for an organization referenced by an invite link status.
 */
export interface OrganizationInviteLinkSsoView {
  /**
   * The organization's SSO identifier, when configured.
   */
  orgSsoId: string | undefined;
  /**
   * Whether SSO is required to redeem this invite link.
   */
  required: boolean;
}

/**
 * Sealed open-organization-invite payload. Produced by
 * [`RegistrationClient::seal_open_org_invite_data`] and consumed by
 * [`RegistrationClient::unseal_open_org_invite_data`]. Both fields are required to unseal;
 * neither half is useful on its own.
 */
export interface SealedOpenOrgInvite {
  /**
   * URL-safe opaque payload; place on the verification-email link.
   */
  sealedData: SealedOpenOrgInviteData;
  /**
   * Paired secret; keep client-side (e.g. `localStorage`) and never send to the server.
   */
  highEntropySecret: HighEntropySecret;
}

/**
 * Server communication configuration
 */
export interface ServerCommunicationConfig {
  /**
   * Bootstrap configuration determining how to establish server communication
   */
  bootstrap: BootstrapConfig;
}

/**
 * Server data for a newly created attachment slot. The caller uploads the
 * encrypted bytes to [`Self::upload_url`] using [`Self::file_upload_type`]
 */
export interface CreatedAttachment {
  /**
   * Server-assigned attachment ID.
   */
  attachmentId: string;
  /**
   * Upload target for the encrypted bytes
   */
  uploadUrl: string;
  /**
   * TermiVault server or Azure Blob Storage.
   */
  fileUploadType: AttachmentFileUploadType;
  /**
   * Cipher returned by the server. For non-admin requests, this is also
   * written to the local repository
   */
  cipher: Cipher;
}

/**
 * State used for initializing the user cryptographic state.
 */
export interface InitUserCryptoRequest {
  /**
   * The user's ID.
   */
  userId: UserId | undefined;
  /**
   * The user's KDF parameters, as received from the prelogin request
   */
  kdfParams: Kdf;
  /**
   * The user's email address
   */
  email: string;
  /**
   * The user's account cryptographic state, containing their signature and
   * public-key-encryption keys, along with the signed security state, protected by the user key
   */
  accountCryptographicState: WrappedAccountCryptographicState;
  /**
   * The method to decrypt the user's account symmetric key (user key)
   */
  method: InitUserCryptoMethod;
  /**
   * Optional V2 upgrade token for automatic key rotation from V1 to V2
   */
  upgradeToken?: V2UpgradeToken;
}

/**
 * State used to re-initialize an unlocked user's cryptographic state after
 * `accountCryptographicState` and `V2UpgradeToken` are received in a sync.
 *
 * This presumes the SDK is already unlocked (has user key in memory).
 */
export interface ReinitUserCryptoRequest {
  /**
   * The user's account cryptographic state, encrypted under the user key
   */
  accountCryptographicState: WrappedAccountCryptographicState;
  /**
   * The SDK uses the in-store (V1) user key to extract the V2 user key from the token,
   * then sets the V2 user key as the active user key before decrypting
   * `account_cryptographic_state`.
   */
  upgradeToken: V2UpgradeToken;
}

/**
 * Temporary struct to hold metadata related to current account
 *
 * Eventually the SDK itself should have this state and we get rid of this struct.
 */
export interface Account {
  id: Uuid;
  email: string;
  name: string | undefined;
}

/**
 * Text-based send content
 */
export interface SendText {
  text: EncString | undefined;
  hidden: boolean;
}

/**
 * The FFI-facing counterpart of the native `PolicyDecision`, with its
 * strongly-typed `data` erased to [`PolicyDataType`] so it can cross the
 * binding boundary.
 */
export interface PolicyDecisionErased {
  /**
   * The organization this enforcement decision is for.
   */
  organizationId: OrganizationId;
  /**
   * The policy data, if any.
   */
  data: PolicyDataType;
  /**
   * Whether the policy is being enforced against the current user for this
   * organization.
   */
  enforced: boolean;
}

/**
 * The action taken when the vault times out.
 */
export type VaultTimeoutAction = "lock" | "logOut";

/**
 * The common bucket of login fields to be re-used across all login mechanisms
 * (e.g., password, SSO, etc.). This will include handling client_id and 2FA.
 */
export interface LoginRequest {
  /**
   * OAuth client identifier
   */
  clientId: string;
  /**
   * Device information for this login request
   */
  device: LoginDeviceRequest;
}

/**
 * The complexity requirements an organization enforces on members' master
 * passwords.
 *
 * This models the same information the server delivers two ways: as the
 * policy's saved JSON `data` blob (parsed for enforcement) and as the typed
 * [`MasterPasswordPolicyResponseModel`] returned at login (bridged via
 * [`From`]).
 */
export interface MasterPasswordPolicyData {
  /**
   * The minimum complexity score required for the master password.
   * Complexity is calculated based on password strength metrics.
   */
  minComplexity?: number;
  /**
   * The minimum length required for the master password.
   */
  minLength?: number;
  /**
   * Whether the master password must contain at least one lowercase letter.
   */
  requireLower?: boolean;
  /**
   * Whether the master password must contain at least one uppercase letter.
   */
  requireUpper?: boolean;
  /**
   * Whether the master password must contain at least one numeric digit.
   */
  requireNumbers?: boolean;
  /**
   * Whether the master password must contain at least one special character.
   */
  requireSpecial?: boolean;
  /**
   * Whether this policy should be enforced when the user logs in.
   * If true, the user will be required to update their master password
   * if it doesn't meet the policy requirements.
   */
  enforceOnLogin?: boolean;
}

/**
 * The context that collects events for its client.
 */
export type FlightRecorderCollectorRole = "BrowserBackground" | "DesktopMain";

/**
 * The credentials for a password + Secret Key login.
 *
 * Deliberately neither `Debug` nor `Serialize`: it holds the master password and Secret Key.
 */
export interface Credentials {
  /**
   * The account's email address.
   */
  username: string;
  /**
   * The account's master password.
   */
  password: string;
  /**
   * The account's Secret Key (Account Key), such as `A3-XXXXXX-...`.
   */
  account_key: string;
  /**
   * Where the account signs in, such as `my.1password.com`.
   */
  sign_in_address: SignInAddress;
}

/**
 * The credentials for a single sign-on login.
 *
 * Unlike [`Credentials`] there is no secret in here: the identity provider authenticates the
 * user and the enrolled device supplies the account keys.
 */
export interface SsoCredentials {
  /**
   * The account's email address.
   */
  username: string;
  /**
   * Where the account signs in, such as `my.1password.com`.
   */
  sign_in_address: SignInAddress;
}

/**
 * The credentials the render process found for an [`AutotypeGetCredentialsRequest`].
 *
 * `Debug` is implemented by hand so the username and password never reach logs.
 */
export interface AutotypeCredentials {
  /**
   * The matching vault item's username.
   */
  username: string;
  /**
   * The matching vault item's password.
   */
  password: string;
}

/**
 * The credentials used for send access requests.
 */
export type SendAccessCredentials =
  SendPasswordCredentials | SendEmailOtpCredentials | SendEmailCredentials;

/**
 * The crypto method used to initialize the user cryptographic state.
 */
export type InitUserCryptoMethod =
  | { masterPasswordUnlock: { password: string; master_password_unlock: MasterPasswordUnlockData } }
  | { clientManagedState: {} }
  | { decryptedKey: { decrypted_user_key: string } }
  | { pin: { pin: string; pin_protected_user_key: EncString } }
  | { pinState: { pin: string } }
  | { pinEnvelope: { pin: string; pin_protected_user_key_envelope: PasswordProtectedKeyEnvelope } }
  | { authRequest: { request_private_key: B64; method: AuthRequestMethod } }
  | {
      deviceKey: {
        device_key: string;
        protected_device_private_key: EncString;
        device_protected_user_key: UnsignedSharedKey;
      };
    }
  | { keyConnector: { master_key: B64; user_key: EncString } }
  | { keyConnectorUrl: { url: string; key_connector_key_wrapped_user_key: EncString } };

/**
 * The current user's relationship to the organization.
 */
export interface OrganizationMembership {
  /**
   * The user's membership status in the organization.
   */
  status: OrganizationUserStatusType;
  /**
   * The user's role in the organization.
   */
  type: OrganizationUserType;
  /**
   * The current user's custom permissions, relevant when [`OrganizationUserType::Custom`] is
   * the user's `type`.
   */
  permissions: Permissions;
  /**
   * The current user's personal user ID.
   */
  userId: UserId;
  /**
   * The current user's organization membership ID.
   * None if the current user has access only through a provider.
   */
  organizationUserId: OrganizationUserId | undefined;
  /**
   * Whether the current user is a direct member of this organization (as opposed to
   * provider-only access).
   */
  isMember: boolean;
  /**
   * Whether the current user accesses this organization through a provider.
   */
  isProviderUser: boolean;
  /**
   * Whether the current user is enrolled in account recovery for this organization.
   */
  resetPasswordEnrolled: boolean;
  /**
   * Whether the current user's account is linked to this organization via SSO.
   */
  ssoBound: boolean;
  /**
   * Whether the current user's account is claimed by this organization.
   */
  userIsClaimedByOrganization: boolean;
  /**
   * Whether the current user has access to Secrets Manager for this organization.
   */
  accessSecretsManager: boolean;
  /**
   * Whether the current user has access to Privileged Controls for this organization.
   */
  accessPam: boolean;
}

/**
 * The data necessary to re-share the user-key to a V1 emergency access membership. Note: The
 * Public-key must be verified/trusted. Further, there is no sender authentication possible here.
 */
export interface V1EmergencyAccessMembership {
  id: Uuid;
  grantee_id: Uuid;
  name: string;
  public_key: PublicKey;
}

/**
 * The data necessary to re-share the user-key to a V1 organization membership. Note: The
 * Public-key must be verified/trusted. Further, there is no sender authentication possible here.
 */
export interface V1OrganizationMembership {
  organization_id: Uuid;
  name: string;
  public_key: PublicKey;
}

/**
 * The device (client) has several events that need to be reported to the shared unlock system.
 * This enum represents the events that need to be reported.
 */
export type DeviceEvent =
  | { ManualLock: { user_id: UserId } }
  | { ManualUnlock: { user_id: UserId; user_key: SymmetricKey } };

/**
 * The generator type the policy forces members to use, overriding their own
 * preference.
 */
export type PasswordGeneratorType = "password" | "passphrase";

/**
 * The kind of a vault item, mapped from its template id. The ids are 1Password's standard
 * category template UUIDs; an unrecognized id is preserved as [`ItemCategory::Unknown`] so nothing
 * is lost.
 */
export type ItemCategory =
  | "Login"
  | "CreditCard"
  | "SecureNote"
  | "Identity"
  | "Password"
  | "Document"
  | "SoftwareLicense"
  | "BankAccount"
  | "Database"
  | "DriverLicense"
  | "OutdoorLicense"
  | "Membership"
  | "Passport"
  | "RewardProgram"
  | "SocialSecurityNumber"
  | "WirelessRouter"
  | "Server"
  | "EmailAccount"
  | "ApiCredential"
  | "MedicalRecord"
  | "SshKey"
  | { Unknown: string };

/**
 * The kind of vault timeout the policy enforces.
 */
export type VaultTimeoutType = "never" | "onAppRestart" | "onSystemLock" | "immediately" | "custom";

/**
 * The organization's plan or license: its tier, limits, and feature entitlements.
 */
export interface OrganizationPlan {
  /**
   * The subscription tier of the organization.
   */
  productTierType: ProductTierType;
  /**
   * The number of licensed seats for the organization.
   */
  seats: number | undefined;
  /**
   * The maximum number of collections the organization can create.
   */
  maxCollections: number | undefined;
  /**
   * The maximum encrypted storage in gigabytes, if limited.
   */
  maxStorageGb: number | undefined;
  /**
   * Whether the organization can create a license file for a self-hosted instance.
   */
  selfHost: boolean;
  /**
   * Whether organization members receive premium features.
   */
  usersGetPremium: boolean;
  /**
   * Whether the organization has access to policies features.
   */
  usePolicies: boolean;
  /**
   * Whether the organization has access to groups features.
   */
  useGroups: boolean;
  /**
   * Whether the organization has access to directory sync features.
   */
  useDirectory: boolean;
  /**
   * Whether the organization has access to event logging features.
   */
  useEvents: boolean;
  /**
   * Whether the organization can enforce TOTP for members.
   */
  useTotp: boolean;
  /**
   * Whether the organization has access to two-factor authentication features.
   */
  use2fa: boolean;
  /**
   * Whether the organization has access to the TermiVault Public API.
   */
  useApi: boolean;
  /**
   * Whether the organization has access to SSO features.
   */
  useSso: boolean;
  /**
   * Whether the organization can manage verified domains.
   */
  useOrganizationDomains: boolean;
  /**
   * Whether the organization can use Key Connector for decryption.
   */
  useKeyConnector: boolean;
  /**
   * Whether the organization has access to SCIM provisioning.
   */
  useScim: boolean;
  /**
   * Whether the organization can use the [`OrganizationUserType::Custom`] role.
   */
  useCustomPermissions: boolean;
  /**
   * Whether the organization has access to the account recovery (admin password reset) feature.
   */
  useResetPassword: boolean;
  /**
   * Whether the organization has access to Secrets Manager.
   */
  useSecretsManager: boolean;
  /**
   * Whether the organization has access to Password Manager.
   */
  usePasswordManager: boolean;
  /**
   * Whether the organization has access to Privileged Access Management features.
   */
  usePam: boolean;
  /**
   * Whether the organization can use the activate autofill policy.
   */
  useActivateAutofillPolicy: boolean;
  /**
   * Whether the organization can automatically confirm new members without manual admin
   * approval.
   */
  useAutomaticUserConfirmation: boolean;
  /**
   * Whether the organization has access to Access Intelligence features.
   */
  useAccessIntelligence: boolean;
  /**
   * Whether the organization can sponsor families plans for members (Families For Enterprises).
   */
  useAdminSponsoredFamilies: boolean;
  /**
   * Whether Secrets Manager ads are disabled for users.
   */
  useDisableSMAdsForUsers: boolean;
  /**
   * Whether the organization has access to phishing blocker features.
   */
  usePhishingBlocker: boolean;
  /**
   * Whether the organization has access to the My Items collection feature.
   * This allows users to store personal items in the organization vault
   * if the Centralize Organization Ownership policy is enabled.
   */
  useMyItems: boolean;
  /**
   * Whether the organization can invite members using invite links.
   */
  useInviteLinks: boolean;
}

/**
 * The outcome of a bulk member operation for one organization member.
 */
export interface OrganizationUserBulkResponse {
  /**
   * The organization membership this outcome refers to.
   */
  id: OrganizationUserId;
  /**
   * Why the operation failed for this member. Absent when it succeeded.
   */
  error: string | undefined;
}

/**
 * The outcome of delivering a broadcast message to one member of a [`BroadcastGroup`].
 * JavaScript counterpart of [`EndpointSendResult`].
 */
export interface IpcEndpointSendResult {
  /**
   * The endpoint the message was sent to.
   */
  endpoint: Endpoint;
  /**
   * Why the send to this endpoint failed. Absent if the send succeeded.
   */
  error: SendError | undefined;
}

/**
 * The parts of a sync response the key management sync handler needs.
 */
export interface CryptoSyncData {
  /**
   * The account's user decryption options, as the server reports them on sync.
   */
  userDecryption?: CryptoSyncUserDecryption;
  /**
   * The account's cryptographic state, as the server reports it on sync.
   */
  accountCryptographicState?: WrappedAccountCryptographicState;
}

/**
 * The platform's answer to "which endpoints are currently members of this [`BroadcastGroup`]?",
 * returned by [`CommunicationBackend::resolve`].
 */
export type BroadcastResolution =
  { Endpoints: Endpoint[] } | { Delegate: Endpoint } | "Unsupported";

/**
 * The provider managing an organization.
 */
export interface OrganizationProvider {
  /**
   * The ID of the provider.
   */
  id: ProviderId;
  /**
   * The type of provider.
   */
  type: ProviderType;
  /**
   * The name of the provider.
   * Should never be None, but server validation is not strict enough to guarantee this.
   */
  name: string | undefined;
}

/**
 * The response to a discover/ping request.
 */
export interface DiscoverResponse {
  /**
   * The version of the client that responded to the discover request.
   */
  version: string;
}

/**
 * The stage a device enrollment is in, for the UI to show.
 */
export type OnePasswordSsoEnrollmentStatus =
  "WaitingForApproval" | "ExchangingCredentials" | "Completing";

/**
 * The status of an organization invite link, used to verify basic availability before an invitee
 * attempts to accept.
 */
export interface OrganizationInviteLinkStatusView {
  /**
   * The name of the organization the invite link belongs to.
   */
  organizationName: string;
  /**
   * Whether invite links are currently enabled for the organization.
   */
  linksEnabled: boolean;
  /**
   * Whether the organization has seats available for new members.
   */
  seatsAvailable: boolean;
  /**
   * Whether invitees can self-confirm using this invite link.
   */
  supportsConfirmation: boolean;
  /**
   * SSO details for the organization, when SSO is configured.
   */
  sso: OrganizationInviteLinkSsoView | undefined;
}

/**
 * The unlock data for a single WebAuthn PRF credential.
 */
export interface WebAuthnPrfUnlockOption {
  /**
   * The private key of the unlock option, wrapped by the key derived from the credential's PRF
   * output
   */
  encryptedPrivateKey: EncString;
  /**
   * The user key, encapsulated with the public key of the unlock option
   */
  encryptedUserKey: UnsignedSharedKey;
  /**
   * Credential ID for this WebAuthn PRF credential.
   */
  credentialId: string | undefined;
  /**
   * Transport methods available for this credential (e.g., "usb", "nfc", "ble", "internal",
   * "hybrid").
   */
  transports: string[] | undefined;
}

/**
 * The unlock factor passed to [`UnlockClient::unlock`].
 */
export type UnlockMethod = { legacy: InitUserCryptoRequest };

/**
 * The user decryption options a sync response carries, narrowed to the parts key management owns.
 */
export interface CryptoSyncUserDecryption {
  /**
   * Unlock data for accounts that have a master password.
   */
  masterPasswordUnlock?: MasterPasswordUnlockData;
  /**
   * Token allowing unlock after a V1 to V2 upgrade, when one is outstanding.
   */
  v2UpgradeToken?: V2UpgradeToken;
  /**
   * The WebAuthn PRF credentials the account can unlock with.
   */
  webAuthnPrfOptions?: WebAuthnPrfUnlockOption[];
  /**
   * The id of the account's current user key.
   */
  userKeyId?: KeyId;
}

/**
 * Type-erased policy type + data for crossing the FFI boundary.
 *
 * Each variant carries the strongly-typed data for one policy, mirroring the
 * generic `Policy::Data` used on the native side. Variants are
 * named identically to (and documented by) the matching [`PolicyType`] variant.
 *
 * The discriminator is serialized under `_policyType` rather than `type` so it
 * cannot collide with a policy data field named `type` (e.g.
 * [`MaximumVaultTimeoutPolicyData`]), which the internally-tagged
 * representation flattens alongside the discriminator.
 */
export type PolicyDataType =
  | { _policyType: "twoFactorAuthentication" }
  | ({ _policyType: "masterPassword" } & MasterPasswordPolicyData)
  | ({ _policyType: "passwordGenerator" } & PasswordGeneratorPolicyData)
  | { _policyType: "singleOrg" }
  | { _policyType: "requireSso" }
  | ({ _policyType: "organizationDataOwnership" } & OrganizationDataOwnershipPolicyData)
  | { _policyType: "disableSend" }
  | ({ _policyType: "sendOptions" } & SendOptionsPolicyData)
  | ({ _policyType: "resetPassword" } & ResetPasswordPolicyData)
  | ({ _policyType: "maximumVaultTimeout" } & MaximumVaultTimeoutPolicyData)
  | { _policyType: "disablePersonalVaultExport" }
  | { _policyType: "activateAutofill" }
  | ({ _policyType: "automaticAppLogIn" } & AutomaticAppLogInPolicyData)
  | { _policyType: "freeFamiliesSponsorship" }
  | { _policyType: "removeUnlockWithPin" }
  | { _policyType: "restrictedItemTypes" }
  | { _policyType: "uriMatchDefaults" }
  | { _policyType: "autotypeDefaultSetting" }
  | { _policyType: "automaticUserConfirmation" }
  | { _policyType: "blockClaimedDomainAccountCreation" }
  | ({ _policyType: "organizationUserNotification" } & OrganizationUserNotificationPolicyData)
  | { _policyType: "sendControls" }
  | ({ _policyType: "fillAssist" } & FillAssistPolicyData)
  | { _policyType: "autotypeGaPolicy" };

/**
 * Type-safe authentication method for a Send, including the authentication data.
 * This ensures that password and email authentication are mutually exclusive.
 */
export type SendAuthType =
  | { type: "none" }
  | { type: "password"; password: string }
  | { type: "hashedPassword"; keyB64: string }
  | { type: "emails"; emails: string[] };

/**
 * Typescript interface that the state bridge needs to implement. The state bridge
 * is a temporary layer that allows quickly transitioning non-repository shaped
 * state to be accessible from within the SDK.
 */
export interface WasmStateBridge {
  set_user_key(value: SymmetricKey): Promise<void>;
  get_user_key(): Promise<SymmetricKey | null>;
  clear_user_key(): Promise<void>;
  set_user_key_id(value: KeyId): Promise<void>;
  get_user_key_id(): Promise<KeyId | null>;
  clear_user_key_id(): Promise<void>;
  set_persistent_pin_envelope(value: PasswordProtectedKeyEnvelope): Promise<void>;
  get_persistent_pin_envelope(): Promise<PasswordProtectedKeyEnvelope | null>;
  clear_persistent_pin_envelope(): Promise<void>;
  set_ephemeral_pin_envelope(value: PasswordProtectedKeyEnvelope): Promise<void>;
  get_ephemeral_pin_envelope(): Promise<PasswordProtectedKeyEnvelope | null>;
  clear_ephemeral_pin_envelope(): Promise<void>;
  set_encrypted_pin(value: EncString): Promise<void>;
  get_encrypted_pin(): Promise<EncString | null>;
  clear_encrypted_pin(): Promise<void>;
  set_pin_length(value: number): Promise<void>;
  get_pin_length(): Promise<number | null>;
  clear_pin_length(): Promise<void>;
  set_v2_upgrade_token(value: V2UpgradeToken): Promise<void>;
  get_v2_upgrade_token(): Promise<V2UpgradeToken | null>;
  clear_v2_upgrade_token(): Promise<void>;
  set_account_cryptographic_state(value: WrappedAccountCryptographicState): Promise<void>;
  get_account_cryptographic_state(): Promise<WrappedAccountCryptographicState | null>;
  clear_account_cryptographic_state(): Promise<void>;
  set_masterpassword_unlock_data(value: MasterPasswordUnlockData): Promise<void>;
  get_masterpassword_unlock_data(): Promise<MasterPasswordUnlockData | null>;
  clear_masterpassword_unlock_data(): Promise<void>;
  set_webauthn_prf_unlock_data(value: WebAuthnPrfUnlockData): Promise<void>;
  get_webauthn_prf_unlock_data(): Promise<WebAuthnPrfUnlockData | null>;
  clear_webauthn_prf_unlock_data(): Promise<void>;
  set_kdf_config(value: Kdf): Promise<void>;
  get_kdf_config(): Promise<Kdf | null>;
  clear_kdf_config(): Promise<void>;
  set_v2_encrypted_migrations_grace_period_start(value: DateTime<Utc>): Promise<void>;
  get_v2_encrypted_migrations_grace_period_start(): Promise<DateTime<Utc> | null>;
  clear_v2_encrypted_migrations_grace_period_start(): Promise<void>;
}

/**
 * Unencrypted metadata of an Item Send
 */
export interface SendItemMetadataView {
  /**
   * Id of the vault item being sent
   */
  itemId: CipherId;
  /**
   * The name of the folder the vault item being sent belongs to
   */
  folderName: string | undefined;
  /**
   * The names of the collections the vault item being sent belongs to
   */
  collectionNames: string[] | undefined;
  /**
   * The name of the organization the vault item being sent belongs to
   */
  organizationName: string | undefined;
  /**
   * The date the vault item being sent was created
   */
  creationDate: DateTime<Utc> | undefined;
  /**
   * The date the vault item being sent was last edited
   */
  revisionDate: DateTime<Utc> | undefined;
}

/**
 * View model for decrypted Send type
 */
export type SendViewType = { File: SendFileView } | { Text: SendTextView } | { Item: SendItemView };

/**
 * View model for decrypted SendFile
 */
export interface SendFileView {
  /**
   * The file's ID
   */
  id: string | undefined;
  /**
   * The file name
   */
  fileName: string;
  /**
   * The file size in bytes as a string
   */
  size: string | undefined;
  /**
   * Readable size, ex: "4.2 KB" or "1.43 GB"
   */
  sizeName: string | undefined;
}

/**
 * View model for decrypted SendItem
 */
export interface SendItemView {
  /**
   * The item content of the send
   */
  data: CipherView;
  /**
   * Unencrypted metadata used to display item information that is not
   * stored directly on the CipherView (e.g. folder/collection names)
   */
  metadata: SendItemMetadataView;
}

/**
 * View model for decrypted SendText
 */
export interface SendTextView {
  /**
   * The text content of the send
   */
  text: string | undefined;
  /**
   * Whether the text is hidden-by-default (masked as ********).
   */
  hidden: boolean;
}

/**
 * View of a send's accessible content, returned after a successful send access call.
 * Name, text, file, and item fields are encrypted and must be decrypted client-side
 * using the key derived from the URL fragment.
 */
export interface SendAccessResponse {
  /**
   * The send access ID
   */
  id: string | undefined;
  /**
   * The send type.
   */
  type: SendType | undefined;
  /**
   * Encrypted send name
   */
  name: string | undefined;
  /**
   * Text content (if type is Text)
   */
  text: SendAccessTextResponse | undefined;
  /**
   * File metadata (if type is File)
   */
  file: SendAccessFileResponse | undefined;
  /**
   * Item metadata (if type is Item)
   */
  data: SendAccessItemResponse | undefined;
  /**
   * When the send expires.
   */
  expirationDate: DateTime<Utc> | undefined;
  /**
   * The creator's identifier (email), if not hidden
   */
  creatorIdentifier: string | undefined;
}

/**
 * View returned after creating a file send.
 *
 * Contains the created send and information needed to upload the file data.
 */
export interface CreateFileSendResponse {
  /**
   * The created send.
   */
  send: SendView;
  /**
   * The upload URL for the file data.
   */
  url: string;
  /**
   * Which upload backend the client should target with the encrypted bytes.
   */
  fileUploadType: FileUploadType;
  /**
   * The file ID assigned by the server.
   */
  fileId: string;
  /**
   * The encrypted file name string (e.g. `"2.ABCD..."`).
   */
  encryptedFileName: string;
  /**
   * The encrypted file bytes, ready to hand to [`SendClient::upload_send_file`]. These were
   * encrypted under the same send key recorded on the created send, and their length was used
   * to populate `file_length` on the create request (matching the legacy client, which sends
   * the encrypted buffer length so the server can enforce storage quotas up-front).
   */
  encryptedFileBuffer: Uint8Array;
}

/**
 * Where an account signs in, such as `my.1password.com`.
 *
 * An individual account uses `my`; a team or business account uses its own name. The domain is a
 * closed set, so only the subdomain needs checking. The access client normalizes and validates the
 * record before using it because foreign bindings construct records directly.
 */
export interface SignInAddress {
  /**
   * The account-specific DNS label, such as `my`.
   */
  subdomain: string;
  /**
   * The 1Password domain on which the account is hosted.
   */
  domain: SignInDomain;
}

/**
 * Where attachment bytes should be uploaded.
 */
export type AttachmentFileUploadType = "Direct" | "Azure";

/**
 * Whether the client may prompt the user to migrate to v2 encryption.
 */
export type MigrationPermission = "Wait" | "Migrate";

export interface AncestorMap {
  ancestors: Map<CollectionId, string>;
}

export interface Attachment {
  id?: string;
  url?: string;
  size?: string;
  /**
   * Readable size, ex: "4.2 KB" or "1.43 GB"
   */
  sizeName?: string;
  fileName?: EncString;
  key?: EncString;
}

export interface AttachmentView {
  id?: string;
  url?: string;
  size?: string;
  sizeName?: string;
  fileName?: string;
  key?: SymmetricKey | undefined;
}

export interface BankAccount {
  bankName?: EncString;
  nameOnAccount?: EncString;
  accountType?: EncString;
  accountNumber?: EncString;
  routingNumber?: EncString;
  branchNumber?: EncString;
  pin?: EncString;
  swiftCode?: EncString;
  iban?: EncString;
  bankContactPhone?: EncString;
}

export interface BankAccountView {
  bankName?: string;
  nameOnAccount?: string;
  accountType?: string;
  accountNumber?: string;
  routingNumber?: string;
  branchNumber?: string;
  pin?: string;
  swiftCode?: string;
  iban?: string;
  bankContactPhone?: string;
}

export interface Card {
  cardholderName?: EncString;
  expMonth?: EncString;
  expYear?: EncString;
  code?: EncString;
  brand?: EncString;
  number?: EncString;
}

export interface CardView {
  cardholderName?: string;
  expMonth?: string;
  expYear?: string;
  code?: string;
  brand?: string;
  number?: string;
}

export interface CipherListView {
  id?: CipherId;
  organizationId?: OrganizationId;
  folderId?: FolderId;
  collectionIds: CollectionId[];
  name: string;
  subtitle: string;
  type: CipherListViewType;
  favorite: boolean;
  reprompt: CipherRepromptType;
  organizationUseTotp: boolean;
  edit: boolean;
  permissions?: CipherPermissions;
  viewPassword: boolean;
  /**
   * The number of attachments
   */
  attachments: number;
  /**
   * Indicates if the cipher has old attachments that need to be re-uploaded
   */
  hasOldAttachments: boolean;
  creationDate: DateTime<Utc>;
  deletedDate?: DateTime<Utc>;
  revisionDate: DateTime<Utc>;
  archivedDate?: DateTime<Utc>;
  /**
   * Hints for the presentation layer for which fields can be copied.
   */
  copyableFields: CopyableCipherFields[];
  localData?: LocalDataView;
  /**
   * True when this view was produced from a server-restricted (PAM-gated) cipher. Only a
   * sub-set of fields are populated. See [`Cipher::partial_data`].
   */
  partial?: boolean;
  /**
   * Decrypted cipher notes for search indexing.
   */
  notes?: string;
  /**
   * Decrypted cipher fields for search indexing.
   * Only includes name and value (for text fields only).
   */
  fields?: FieldListView[];
  /**
   * Decrypted attachment filenames for search indexing.
   */
  attachmentNames?: string[];
}

export interface CipherPermissions {
  delete: boolean;
  restore: boolean;
}

export interface CipherView {
  id?: CipherId;
  organizationId?: OrganizationId;
  folderId?: FolderId;
  collectionIds: CollectionId[];
  key?: SymmetricKey | undefined;
  name: string;
  notes?: string;
  type: CipherType;
  login?: LoginView;
  identity?: IdentityView;
  card?: CardView;
  secureNote?: SecureNoteView;
  sshKey?: SshKeyView;
  bankAccount?: BankAccountView;
  driversLicense?: DriversLicenseView;
  passport?: PassportView;
  favorite: boolean;
  reprompt: CipherRepromptType;
  organizationUseTotp: boolean;
  edit: boolean;
  permissions?: CipherPermissions;
  viewPassword: boolean;
  localData?: LocalDataView;
  attachments?: AttachmentView[];
  /**
   * Attachments that failed to decrypt. Only present when there are decryption failures.
   */
  attachmentDecryptionFailures?: AttachmentView[];
  fields?: FieldView[];
  passwordHistory?: PasswordHistoryView[];
  creationDate: DateTime<Utc>;
  deletedDate?: DateTime<Utc>;
  revisionDate: DateTime<Utc>;
  archivedDate?: DateTime<Utc>;
  /**
   * True when this view was produced from a server-restricted (PAM-gated) cipher. Only a
   * sub-set of fields are populated; every secret field is absent. See
   * [`Cipher::partial_data`].
   * Such a view is fail-closed against re-encryption: passing it to any encrypt path returns
   * [`bitwarden_crypto::CryptoError::EncryptRestrictedView`] rather than silently stripping
   * secrets.
   */
  partial?: boolean;
}

export interface Collection {
  id: CollectionId | undefined;
  organizationId: OrganizationId;
  name: EncString;
  externalId: string | undefined;
  hidePasswords: boolean;
  readOnly: boolean;
  manage: boolean;
  defaultUserCollectionEmail: string | undefined;
  type: CollectionType;
  /**
   * True when an enabled PAM access rule governs the collection. Derived by the server; `None`
   * when the source does not say.
   */
  hasEnabledAccessRule?: boolean;
}

export interface CollectionView {
  id: CollectionId | undefined;
  organizationId: OrganizationId;
  name: string;
  externalId: string | undefined;
  hidePasswords: boolean;
  readOnly: boolean;
  manage: boolean;
  type: CollectionType;
  /**
   * True when an enabled PAM access rule governs the collection. Derived by the server; `None`
   * when the source does not say.
   */
  hasEnabledAccessRule?: boolean;
}

export interface DriversLicense {
  firstName?: EncString;
  middleName?: EncString;
  lastName?: EncString;
  dateOfBirth?: EncString;
  licenseNumber?: EncString;
  issuingCountry?: EncString;
  issuingState?: EncString;
  issueDate?: EncString;
  expirationDate?: EncString;
  issuingAuthority?: EncString;
  licenseClass?: EncString;
}

export interface DriversLicenseView {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  dateOfBirth?: NaiveDate;
  licenseNumber?: string;
  issuingCountry?: string;
  issuingState?: string;
  issueDate?: NaiveDate;
  expirationDate?: NaiveDate;
  issuingAuthority?: string;
  licenseClass?: string;
}

export interface EncryptionContext {
  /**
   * The Id of the user that encrypted the cipher. It should always represent a UserId, even for
   * Organization-owned ciphers
   */
  encryptedFor: UserId;
  /**
   * Hex-encoded id of the key the cipher's fields are wrapped under - the organization key for
   * Organization-owned ciphers, otherwise the user key - captured at the time the cipher was
   * encrypted. The server uses it to reject writes made under a wrong key.
   */
  encryptedByKeyId?: string;
  cipher: Cipher;
}

export interface Fido2Credential {
  credentialId: EncString;
  keyType: EncString;
  keyAlgorithm: EncString;
  keyCurve: EncString;
  keyValue: EncString;
  rpId: EncString;
  userHandle?: EncString;
  userName?: EncString;
  counter: EncString;
  rpName?: EncString;
  userDisplayName?: EncString;
  discoverable: EncString;
  creationDate: DateTime<Utc>;
}

export interface Fido2CredentialFullView {
  credentialId: string;
  keyType: string;
  keyAlgorithm: string;
  keyCurve: string;
  keyValue: string;
  rpId: string;
  userHandle?: string;
  userName?: string;
  counter: string;
  rpName?: string;
  userDisplayName?: string;
  discoverable: string;
  creationDate: DateTime<Utc>;
}

export interface Fido2CredentialListView {
  credentialId: string;
  rpId: string;
  userHandle?: string;
  userName?: string;
  userDisplayName?: string;
  counter: string;
}

export interface Fido2CredentialNewView {
  credentialId: string;
  keyType: string;
  keyAlgorithm: string;
  keyCurve: string;
  rpId: string;
  userHandle?: string;
  userName?: string;
  counter: string;
  rpName?: string;
  userDisplayName?: string;
  creationDate: DateTime<Utc>;
}

export interface Fido2CredentialView {
  credentialId: string;
  keyType: string;
  keyAlgorithm: string;
  keyCurve: string;
  /**
   * The raw private key material for this passkey credential.
   * Callers that receive `Fido2CredentialView` over a binding boundary should
   * treat this field with the same care as any private key material.
   */
  keyValue: string;
  rpId: string;
  userHandle?: string;
  userName?: string;
  counter: string;
  rpName?: string;
  userDisplayName?: string;
  discoverable: string;
  creationDate: DateTime<Utc>;
}

export interface Field {
  name?: EncString;
  value?: EncString;
  type: FieldType;
  linkedId?: LinkedIdType;
}

export interface FieldView {
  name?: string;
  value?: string;
  type: FieldType;
  linkedId?: LinkedIdType;
}

export interface Folder {
  id: FolderId | undefined;
  name: EncString;
  revisionDate: DateTime<Utc>;
}

export interface FolderView {
  id: FolderId | undefined;
  name: string;
  revisionDate: DateTime<Utc>;
}

export interface Identity {
  title?: EncString;
  firstName?: EncString;
  middleName?: EncString;
  lastName?: EncString;
  address1?: EncString;
  address2?: EncString;
  address3?: EncString;
  city?: EncString;
  state?: EncString;
  postalCode?: EncString;
  country?: EncString;
  company?: EncString;
  email?: EncString;
  phone?: EncString;
  ssn?: EncString;
  username?: EncString;
  passportNumber?: EncString;
  licenseNumber?: EncString;
}

export interface IdentityView {
  title?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  company?: string;
  email?: string;
  phone?: string;
  ssn?: string;
  username?: string;
  passportNumber?: string;
  licenseNumber?: string;
}

export interface LocalData {
  lastUsedDate?: DateTime<Utc>;
  lastLaunched?: DateTime<Utc>;
}

export interface LocalDataView {
  lastUsedDate?: DateTime<Utc>;
  lastLaunched?: DateTime<Utc>;
}

export interface Login {
  username?: EncString;
  password?: EncString;
  passwordRevisionDate?: DateTime<Utc>;
  uris?: LoginUri[];
  totp?: EncString;
  autofillOnPageLoad?: boolean;
  /**
   * Whether the login's credentials may answer HTTP authentication challenges. Stored
   * unencrypted, like `autofill_on_page_load`.
   */
  httpAuthenticationEnabled?: boolean;
  fido2Credentials?: Fido2Credential[];
}

export interface LoginListView {
  fido2Credentials?: Fido2CredentialListView[];
  hasFido2: boolean;
  username?: string;
  totp?: string;
  uris?: LoginUriView[];
}

export interface LoginUri {
  uri?: EncString;
  match?: UriMatchType;
  uriChecksum?: EncString;
}

export interface LoginUriView {
  uri?: string;
  match?: UriMatchType;
  uriChecksum?: string;
}

export interface LoginView {
  username?: string;
  password?: string;
  passwordRevisionDate?: DateTime<Utc>;
  uris?: LoginUriView[];
  totp?: string;
  autofillOnPageLoad?: boolean;
  /**
   * Whether the login's credentials may answer HTTP authentication challenges. Sealed in the
   * blob for blob-encrypted ciphers, and stored unencrypted on [`Login`] for ciphers in the
   * legacy field-level format.
   */
  httpAuthenticationEnabled?: boolean;
  fido2Credentials?: Fido2CredentialView[];
}

export interface Passport {
  surname?: EncString;
  givenName?: EncString;
  dateOfBirth?: EncString;
  sex?: EncString;
  birthPlace?: EncString;
  nationality?: EncString;
  issuingCountry?: EncString;
  passportNumber?: EncString;
  passportType?: EncString;
  nationalIdentificationNumber?: EncString;
  issuingAuthority?: EncString;
  issueDate?: EncString;
  expirationDate?: EncString;
}

export interface PassportView {
  surname?: string;
  givenName?: string;
  dateOfBirth?: NaiveDate;
  sex?: string;
  birthPlace?: string;
  nationality?: string;
  issuingCountry?: string;
  passportNumber?: string;
  passportType?: string;
  nationalIdentificationNumber?: string;
  issuingAuthority?: string;
  issueDate?: NaiveDate;
  expirationDate?: NaiveDate;
}

export interface PasswordChangeAndRotateUserKeysRequest {
  old_password: string;
  password: string;
  hint: string | undefined;
  trusted_emergency_access_public_keys: PublicKey[];
  trusted_organization_public_keys: PublicKey[];
}

export interface PasswordHistory {
  password: EncString;
  lastUsedDate: DateTime<Utc>;
}

export interface PasswordHistoryView {
  password: string;
  lastUsedDate: DateTime<Utc>;
}

export interface Repositories {
  cipher: Repository<Cipher> | null;
  folder: Repository<Folder> | null;
  local_user_data_key_state: Repository<LocalUserDataKeyState> | null;
  organization_shared_key: Repository<OrganizationSharedKey> | null;
  send: Repository<Send> | null;
  policy: Repository<Policy> | null;
  organization: Repository<ProfileOrganization> | null;
}

export interface RotateUserKeysRequest {
  key_rotation_method: KeyRotationMethod;
  trusted_emergency_access_public_keys: PublicKey[];
  /**
   * Organization public keys the user confirmed as trusted. Only needed when the rotation
   * shares the new user key for account recovery.
   */
  trusted_organization_public_keys: PublicKey[];
  upgrade_token_action: UpgradeTokenAction;
}

export interface SecureNote {
  type: SecureNoteType;
}

export interface SecureNoteView {
  type: SecureNoteType;
}

export interface Send {
  id: SendId | undefined;
  accessId: string | undefined;
  name: EncString;
  notes: EncString | undefined;
  key: EncString;
  password: string | undefined;
  type: SendType;
  file: SendFile | undefined;
  text: SendText | undefined;
  data: SendItem | undefined;
  maxAccessCount: number | undefined;
  accessCount: number;
  disabled: boolean;
  hideEmail: boolean;
  revisionDate: DateTime<Utc>;
  deletionDate: DateTime<Utc>;
  expirationDate: DateTime<Utc> | undefined;
  /**
   * Email addresses for OTP authentication (comma-separated).
   *
   * **Note**: Mutually exclusive with `password`. If both `password` and `emails` are
   * set, password authentication takes precedence and email OTP is ignored.
   */
  emails: string | undefined;
  authType: AuthType;
}

export interface SendAccessItemMetadataResponse {
  /**
   * Id of the vault item being sent
   */
  itemId: CipherId;
  /**
   * The encrypted name of the folder the vault item being sent belongs to
   */
  folderName: string | undefined;
  /**
   * The encrypted names of the collections the vault item being sent belongs to
   */
  collectionNames: string[] | undefined;
  /**
   * The name of the organization the vault item being sent belongs to. This is stored
   * unencrypted unlike other metadata.
   */
  organizationName: string | undefined;
  /**
   * The date the vault item being sent was created
   */
  creationDate: DateTime<Utc> | undefined;
  /**
   * The date the vault item being sent was last edited
   */
  revisionDate: DateTime<Utc> | undefined;
}

export interface SendListView {
  id: SendId | undefined;
  accessId: string | undefined;
  name: string;
  type: SendType;
  disabled: boolean;
  revisionDate: DateTime<Utc>;
  deletionDate: DateTime<Utc>;
  expirationDate: DateTime<Utc> | undefined;
  authType: AuthType;
}

export interface SendView {
  id: SendId | undefined;
  accessId: string | undefined;
  name: string;
  notes: string | undefined;
  /**
   * Base64 encoded key
   */
  key: string | undefined;
  /**
   * Replace or add a password to an existing send. The SDK will always return None when
   * decrypting a [Send]
   * TODO: We should revisit this, one variant is to have `[Create, Update]SendView` DTOs.
   */
  newPassword: string | undefined;
  /**
   * Denote if an existing send has a password. The SDK will ignore this value when creating or
   * updating sends.
   */
  hasPassword: boolean;
  type: SendType;
  file: SendFileView | undefined;
  text: SendTextView | undefined;
  data: SendItemView | undefined;
  maxAccessCount: number | undefined;
  accessCount: number;
  disabled: boolean;
  hideEmail: boolean;
  revisionDate: DateTime<Utc>;
  deletionDate: DateTime<Utc>;
  expirationDate: DateTime<Utc> | undefined;
  /**
   * Email addresses for OTP authentication.
   * **Note**: Mutually exclusive with `new_password`. If both are set, only password
   * authentication will be used. When creating or editing sends, use [crate::SendAuthType]
   * to ensure mutual exclusivity at the type level.
   */
  emails: string[];
  authType: AuthType;
}

export interface SshKey {
  /**
   * SSH private key (ed25519/rsa) in unencrypted openssh private key format [OpenSSH private key](https://github.com/openssh/openssh-portable/blob/master/PROTOCOL.key)
   */
  privateKey: EncString;
  /**
   * SSH public key (ed25519/rsa) according to [RFC4253](https://datatracker.ietf.org/doc/html/rfc4253#section-6.6).
   */
  publicKey?: EncString;
  /**
   * SSH fingerprint using SHA256 in the format: `SHA256:BASE64_ENCODED_FINGERPRINT`.
   */
  fingerprint?: EncString;
}

export interface SshKeyView {
  /**
   * SSH private key (ed25519/rsa) in unencrypted openssh private key format [OpenSSH private key](https://github.com/openssh/openssh-portable/blob/master/PROTOCOL.key)
   */
  privateKey: string;
  /**
   * SSH public key (ed25519/rsa) according to [RFC4253](https://datatracker.ietf.org/doc/html/rfc4253#section-6.6)
   */
  publicKey: string;
  /**
   * SSH fingerprint using SHA256 in the format: `SHA256:BASE64_ENCODED_FINGERPRINT`
   */
  fingerprint: string;
}

export interface TotpResponse {
  /**
   * Generated TOTP code
   */
  code: string;
  /**
   * Time period
   */
  period: number;
}

export interface TrustDeviceResponse {
  /**
   * Base64 encoded device key
   */
  device_key: B64;
  /**
   * UserKey encrypted with DevicePublicKey
   */
  protected_user_key: UnsignedSharedKey;
  /**
   * DevicePrivateKey encrypted with [DeviceKey]
   */
  protected_device_private_key: EncString;
  /**
   * DevicePublicKey encrypted with [UserKey](super::UserKey)
   */
  protected_device_public_key: EncString;
}

export type AppendType = "random" | { websiteName: { website: string } };

export type CipherListViewType =
  | { login: LoginListView }
  | "secureNote"
  | { card: CardListView }
  | "identity"
  | "sshKey"
  | { bankAccount: BankAccountListView }
  | "passport"
  | "driversLicense";

export type DeviceType =
  | "Android"
  | "iOS"
  | "ChromeExtension"
  | "FirefoxExtension"
  | "OperaExtension"
  | "EdgeExtension"
  | "WindowsDesktop"
  | "MacOsDesktop"
  | "LinuxDesktop"
  | "ChromeBrowser"
  | "FirefoxBrowser"
  | "OperaBrowser"
  | "EdgeBrowser"
  | "IEBrowser"
  | "UnknownBrowser"
  | "AndroidAmazon"
  | "UWP"
  | "SafariBrowser"
  | "VivaldiBrowser"
  | "VivaldiExtension"
  | "SafariExtension"
  | "SDK"
  | "Server"
  | "WindowsCLI"
  | "MacOsCLI"
  | "LinuxCLI"
  | "DuckDuckGoBrowser";

export type ExportFormat = "Csv" | "Json" | { EncryptedJson: { password: string } };

export type KeyAlgorithm =
  "Ed25519" | "Rsa3072" | "Rsa4096" | "EcdsaP256" | "EcdsaP384" | "EcdsaP521";

export type KeyRotationMethod =
  { Password: { password: string } } | { KeyConnector: { key_connector_url: string } } | "Tde";

export type LinkedIdType = LoginLinkedIdType | CardLinkedIdType | IdentityLinkedIdType;

export type PassphraseError = { InvalidNumWords: { minimum: number; maximum: number } };

export type UpgradeTokenAction = "Skip" | "CreateIfNeeded";

export type UsernameGeneratorRequest =
  | { word: { capitalize: boolean; include_number: boolean } }
  | { subaddress: { type: AppendType; email: string } }
  | { catchall: { type: AppendType; domain: string } }
  | { forwarded: { service: ForwarderServiceType; website: string | undefined } };

/**
 * Wrapper for attachment admin operations. Uses the admin server API endpoints and does
 * not modify local state.
 */
export class AttachmentAdminClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new attachment slot on the server using the admin endpoint.
   * Affects server data only, does not modify local state.
   *
   * The caller must upload the encrypted bytes to [`CreatedAttachment::upload_url`]
   * using the transport in [`CreatedAttachment::file_upload_type`].
   *
   * If a later step fails after slot creation, the SDK best-effort deletes the
   * orphaned slot via the admin endpoint and returns the original error.
   */
  create_attachment(
    cipher_id: CipherId,
    request: CreateAttachmentRequest,
  ): Promise<CreatedAttachment>;
  /**
   * Deletes an attachment from a cipher using the admin endpoint.
   * Affects server data only, does not modify local state.
   */
  delete_attachment(cipher_id: CipherId, attachment_id: string): Promise<Cipher>;
  /**
   * Fetches the download URL for an attachment from the admin API. The admin client has
   * no local repository to fall back to on 404, so a server-side 404 is surfaced as
   * [`CipherAdminGetAttachmentDownloadUrlError::NotFound`] for the caller to handle.
   */
  get_attachment_download_url(cipher_id: CipherId, attachment_id: string): Promise<string>;
}

/**
 * Wrapper for attachment-specific cipher operations.
 */
export class AttachmentsClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Returns a new client for performing attachment admin operations.
   * Uses the admin server API endpoints and does not modify local state.
   */
  admin(): AttachmentAdminClient;
  /**
   * Creates a new attachment slot on the server and updates local repository
   * state with the merged cipher returned by the server.
   *
   * The caller must upload the encrypted bytes to [`CreatedAttachment::upload_url`]
   * using the transport in [`CreatedAttachment::file_upload_type`].
   *
   * If a later step fails after slot creation, the SDK best-effort deletes the
   * orphaned slot and returns the original error.
   */
  create_attachment(
    cipher_id: CipherId,
    request: CreateAttachmentRequest,
  ): Promise<CreatedAttachment>;
  decrypt_buffer(
    cipher: Cipher,
    attachment: AttachmentView,
    encrypted_buffer: Uint8Array | number[],
  ): Uint8Array;
  /**
   * Deletes an attachment from a cipher, and updates the local repository with the new
   * cipher data returned from the API.
   */
  delete_attachment(cipher_id: CipherId, attachment_id: string): Promise<Cipher>;
  /**
   * Returns the attachment download URL.
   *
   * With `emergency_access_id`, uses the emergency-access endpoint and never falls back.
   * Otherwise uses the cipher endpoint and falls back to the local repository on 404.
   */
  get_attachment_download_url(
    cipher_id: CipherId,
    attachment_id: string,
    emergency_access_id?: string | null,
  ): Promise<string>;
  /**
   * Returns a renewed upload URL for an attachment.
   * Does not modify the attachment slot.
   */
  renew_file_upload_url(cipher_id: CipherId, attachment_id: string): Promise<string>;
  /**
   * Upgrades a legacy v1 attachment to `CipherKey(AttachmentKey(Contents))`.
   *
   * Downloads and re-encrypts the attachment, creates a new slot, uploads the
   * new bytes, then deletes the old attachment. If the upload fails, it tries
   * to delete the new slot before returning the error. Returns the decrypted
   * cipher view.
   */
  upgrade_attachment(cipher_id: CipherId, attachment_id: string): Promise<CipherView>;
}

/**
 * Subclient containing auth functionality.
 */
export class AuthClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Client for login functionality
   */
  login(): LoginClient;
  /**
   * Client for initializing user account cryptography and unlock methods after JIT provisioning
   */
  registration(): RegistrationClient;
  /**
   * Client for send access functionality
   */
  send_access(): SendAccessClient;
}

/**
 * Indicates the authentication strategy to use when accessing a Send
 */
export enum AuthType {
  /**
   * Email-based OTP authentication
   */
  Email = 0,
  /**
   * Password-based authentication
   */
  Password = 1,
  /**
   * No authentication required
   */
  None = 2,
}

/**
 * The current biometric capability state for a specific user on this client.
 */
export enum BiometricsStatus {
  /**
   * Biometrics is available and can be used immediately.
   */
  Available = 0,
  /**
   * Biometrics is supported, but user interaction is required before unlock can proceed.
   */
  UnlockNeeded = 1,
  /**
   * Biometrics hardware or platform support is unavailable.
   */
  HardwareUnavailable = 2,
  /**
   * Biometrics is supported but not enabled for this user.
   */
  NotEnabled = 3,
}

export enum CardLinkedIdType {
  CardholderName = 300,
  ExpMonth = 301,
  ExpYear = 302,
  Code = 303,
  Brand = 304,
  Number = 305,
}

/**
 * Client for performing admin operations on ciphers. Unlike the regular CiphersClient,
 * this client uses the admin server API endpoints, and does not modify local state.
 */
export class CipherAdminClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new [Cipher] for an organization, using the admin server endpoints.
   * Creates the Cipher on the server only, does not store it to local state.
   */
  create(request: CipherCreateRequest): Promise<CipherView>;
  /**
   * Deletes the Cipher with the matching CipherId from the server, using the admin endpoint.
   * Affects server data only, does not modify local state.
   */
  delete(cipher_id: CipherId): Promise<void>;
  /**
   * Deletes all Cipher objects with a matching CipherId from the server, using the admin
   * endpoint. Affects server data only, does not modify local state.
   */
  delete_many(cipher_ids: CipherId[], organization_id: OrganizationId): Promise<void>;
  /**
   * Edit an existing [Cipher] and save it to the server.
   */
  edit(request: CipherEditRequest, original_cipher_view: CipherView): Promise<CipherView>;
  /**
   * Fetches and decrypts all ciphers assigned to the current user for an organization.
   */
  list_assigned_org_ciphers(org_id: OrganizationId): Promise<ListOrganizationCiphersResult>;
  /**
   * Get all ciphers for an organization.
   */
  list_org_ciphers(
    org_id: OrganizationId,
    include_member_items: boolean,
  ): Promise<ListOrganizationCiphersResult>;
  /**
   * Fetches all Login ciphers for an organization and decrypts them to full [crate::CipherView].
   */
  list_org_login_ciphers(org_id: OrganizationId): Promise<DecryptCipherResult>;
  /**
   * Restores a soft-deleted cipher on the server, using the admin endpoint.
   */
  restore(cipher_id: CipherId): Promise<CipherView>;
  /**
   * Restores multiple soft-deleted ciphers on the server.
   */
  restore_many(cipher_ids: CipherId[], org_id: OrganizationId): Promise<DecryptCipherListResult>;
  /**
   * Soft-deletes the Cipher with the matching CipherId from the server, using the admin
   * endpoint. Affects server data only, does not modify local state.
   */
  soft_delete(cipher_id: CipherId): Promise<void>;
  /**
   * Soft-deletes all Cipher objects for the given CipherIds from the server, using the admin
   * endpoint. Affects server data only, does not modify local state.
   */
  soft_delete_many(cipher_ids: CipherId[], organization_id: OrganizationId): Promise<void>;
  /**
   * Adds the cipher matched by [CipherId] to any number of collections on the server.
   */
  update_collection(cipher_id: CipherId, collection_ids: CollectionId[]): Promise<CipherView>;
}

export enum CipherRepromptType {
  None = 0,
  Password = 1,
}

/**
 * Client for evaluating credential risk for login ciphers.
 */
export class CipherRiskClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Evaluate security risks for multiple login ciphers concurrently.
   *
   * For each cipher:
   * 1. Calculates password strength (0-4) using zxcvbn with cipher-specific context
   * 2. Optionally checks if the password has been exposed via Have I Been Pwned API
   * 3. Counts how many times the password is reused in the provided `password_map`
   *
   * Returns a vector of `CipherRisk` results, one for each input cipher.
   *
   * ## HIBP Check Results (`exposed_result` field)
   *
   * The `exposed_result` field uses the `ExposedPasswordResult` enum with three possible states:
   * - `NotChecked`: Password exposure check was not performed because:
   *   - `check_exposed` option was `false`, or
   *   - Password was empty
   * - `Found(n)`: Successfully checked via HIBP API, password appears in `n` data breaches
   * - `Error(msg)`: HIBP API request failed with error message `msg`
   *
   * # Errors
   *
   * This method only returns `Err` for internal logic failures. HIBP API errors are
   * captured per-cipher in the `exposed_result` field as `ExposedPasswordResult::Error(msg)`.
   */
  compute_risk(
    login_details: CipherLoginDetails[],
    options: CipherRiskOptions,
  ): Promise<CipherRiskResult[]>;
  /**
   * Build password reuse map for a list of login ciphers.
   *
   * Returns a map where keys are passwords and values are the number of times
   * each password appears in the provided list. This map can be passed to `compute_risk()`
   * to enable password reuse detection.
   */
  password_reuse_map(login_details: CipherLoginDetails[]): PasswordReuseMap;
}

export enum CipherType {
  Login = 1,
  SecureNote = 2,
  Card = 3,
  Identity = 4,
  SshKey = 5,
  BankAccount = 6,
  DriversLicense = 7,
  Passport = 8,
}

export class CiphersClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Returns a new client for performing admin operations.
   * Uses the admin server API endpoints and does not modify local state.
   */
  admin(): CipherAdminClient;
  /**
   * Updates collection membership for multiple [`Cipher`](crate::Cipher) objects.
   *
   * When `remove_collections` is `true`, the given collection IDs are removed from each cipher.
   * When `false`, they are added without introducing duplicates.
   */
  bulk_update_collections(
    organization_id: OrganizationId,
    cipher_ids: CipherId[],
    collection_ids: CollectionId[],
    remove_collections: boolean,
  ): Promise<void>;
  /**
   * Creates a new [Cipher] and saves it to the server.
   */
  create(request: CipherCreateRequest): Promise<CipherView>;
  decrypt(cipher: Cipher): Promise<CipherView>;
  /**
   * Decrypt cipher list. Fails if any cipher fails to decrypt.
   */
  decrypt_list(ciphers: Cipher[]): Promise<CipherListView[]>;
  /**
   * Decrypt full cipher list
   * Returns both successfully fully decrypted ciphers and any that failed to decrypt
   */
  decrypt_list_full_with_failures(ciphers: Cipher[]): Promise<DecryptCipherResult>;
  /**
   * Decrypt cipher list with failures
   * Returns both successfully decrypted ciphers and any that failed to decrypt
   */
  decrypt_list_with_failures(ciphers: Cipher[]): Promise<DecryptCipherListResult>;
  /**
   * Deletes the [Cipher] with the matching [CipherId] from the server.
   */
  delete(cipher_id: CipherId): Promise<void>;
  /**
   * Deletes all [Cipher] objects with a matching [CipherId] from the server.
   */
  delete_many(cipher_ids: CipherId[], organization_id?: OrganizationId | null): Promise<void>;
  /**
   * Edit an existing [Cipher] and save it to the server.
   */
  edit(request: CipherEditRequest): Promise<CipherView>;
  /**
   * Edit a PAM-gated [`Cipher`] whose secrets were revealed under an active lease.
   *
   * [`CiphersClient::edit`] builds its original from local state, which for a gated cipher only
   * ever holds the partial copy, and so refuses. Pass the full view obtained from the
   * lease-authorised read as `original_cipher_view` — it is what password history is diffed
   * against.
   *
   * The returned view reflects what was persisted, so it is partial: the server withholds
   * secrets from a gated write-return. The caller keeps its own full copy in memory.
   */
  edit_gated(request: CipherEditRequest, original_cipher_view: CipherView): Promise<CipherView>;
  /**
   * Update only `folder_id` and `favorite` on an existing [Cipher].
   *
   * Intended for users who do not have edit permissions on the cipher, but
   * are still allowed to change these personal organization fields.
   */
  edit_partial(request: CipherPartialEditRequest): Promise<CipherView>;
  encrypt(cipher_view: CipherView): Promise<EncryptionContext>;
  /**
   * Encrypt a cipher with the provided key. This should only be used when rotating encryption
   * keys in the Web client.
   *
   * Until key rotation is fully implemented in the SDK, this method must be provided the new
   * symmetric key in base64 format. See PM-23084
   *
   * The cipher key is wrapped with the new key. A cipher key is generated if the cipher
   * does not already have one.
   *
   * Returns [`CipherError::AttachmentsWithoutKeys`] if any attachment lacks its own key.
   */
  encrypt_cipher_for_rotation(cipher_view: CipherView, new_key: B64): Promise<EncryptionContext>;
  /**
   * Encrypt a list of cipher views.
   *
   * This method attempts to encrypt all ciphers in the list. If any cipher
   * fails to encrypt, the entire operation fails and an error is returned.
   */
  encrypt_list(cipher_views: CipherView[]): Promise<EncryptionContext[]>;
  /**
   * Get [Cipher] by ID from state and decrypt it to a [CipherView].
   */
  get(cipher_id: CipherId): Promise<CipherView>;
  /**
   * Get all ciphers from state and decrypt them to full [CipherView], returning both
   * successes and failures. This method will not fail when some ciphers fail to decrypt,
   * allowing for graceful handling of corrupted or problematic cipher data.
   */
  get_all(): Promise<DecryptCipherResult>;
  /**
   * Get all ciphers from state and decrypt them to [crate::CipherListView], returning both
   * successes and failures. This method will not fail when some ciphers fail to decrypt,
   * allowing for graceful handling of corrupted or problematic cipher data.
   */
  list(): Promise<DecryptCipherListResult>;
  /**
   * Moves multiple [`Cipher`](crate::Cipher) objects to a folder, or clears their folder when
   * `folder_id` is `None`.
   */
  move_many(cipher_ids: CipherId[], folder_id?: FolderId | null): Promise<void>;
  move_to_organization(cipher_view: CipherView, organization_id: OrganizationId): CipherView;
  /**
   * Restores a soft-deleted cipher on the server.
   */
  restore(cipher_id: CipherId): Promise<CipherView>;
  /**
   * Restores multiple soft-deleted ciphers on the server.
   */
  restore_many(cipher_ids: CipherId[]): Promise<DecryptCipherListResult>;
  /**
   * Temporary method used to re-encrypt FIDO2 credentials for a cipher view.
   * Necessary until the TS clients utilize the SDK entirely for FIDO2 credentials management.
   * TS clients create decrypted FIDO2 credentials that need to be encrypted manually when
   * encrypting the rest of the CipherView.
   * TODO: Remove once TS passkey provider implementation uses SDK - PM-8313
   */
  set_fido2_credentials(
    cipher_view: CipherView,
    fido2_credentials: Fido2CredentialFullView[],
  ): CipherView;
  /**
   * Moves a cipher into an organization, adds it to collections, and calls the share_cipher API.
   */
  share_cipher(
    cipher_view: CipherView,
    organization_id: OrganizationId,
    collection_ids: CollectionId[],
    original_cipher_view?: CipherView | null,
  ): Promise<CipherView>;
  /**
   * Moves a group of ciphers into an organization, adds them to collections, and calls the
   * share_ciphers API.
   */
  share_ciphers_bulk(
    cipher_views: CipherView[],
    organization_id: OrganizationId,
    collection_ids: CollectionId[],
  ): Promise<CipherView[]>;
  /**
   * Soft-deletes the [Cipher] with the matching [CipherId] from the server.
   */
  soft_delete(cipher_id: CipherId): Promise<void>;
  /**
   * Soft-deletes all [Cipher] objects for the given [CipherId]s from the server.
   */
  soft_delete_many(cipher_ids: CipherId[], organization_id?: OrganizationId | null): Promise<void>;
  /**
   * Adds the cipher matched by [CipherId] to any number of collections on the server.
   */
  update_collection(cipher_id: CipherId, collection_ids: CollectionId[]): Promise<CipherView>;
}

/**
 * Type of collection
 */
export enum CollectionType {
  /**
   * Default collection type. Can be assigned by an organization to user(s) or group(s)
   */
  SharedCollection = 0,
  /**
   * Default collection assigned to a user for an organization that has
   * OrganizationDataOwnership (formerly PersonalOwnership) policy enabled.
   */
  DefaultUserCollection = 1,
}

export class CollectionViewNodeItem {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  get_ancestors(): AncestorMap;
  get_children(): CollectionView[];
  get_item(): CollectionView;
  get_parent(): CollectionView | undefined;
}

export class CollectionViewTree {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  get_flat_items(): CollectionViewNodeItem[];
  get_item_for_view(collection_view: CollectionView): CollectionViewNodeItem | undefined;
  get_root_items(): CollectionViewNodeItem[];
}

export class CollectionsClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  decrypt(collection: Collection): CollectionView;
  decrypt_list(collections: Collection[]): CollectionView[];
  /**
   * Decrypts a list of collections, returning successes and failures separately.
   *
   * Unlike `decrypt_list`, a single collection that fails to decrypt (e.g. due to a missing
   * organization key) does not abort the entire batch — it is returned in `failures` instead.
   */
  decrypt_list_with_failures(collections: Collection[]): DecryptCollectionListResult;
  /**
   * Encrypts a [CollectionView] into an encrypted [Collection] using the organization key.
   */
  encrypt(collection_view: CollectionView): Collection;
  /**
   * Encrypts a list of [CollectionView]s into encrypted [Collection]s using the organization
   * key.
   */
  encrypt_list(collection_views: CollectionView[]): Collection[];
  /**
   *
   * Returns the vector of CollectionView objects in a tree structure based on its implemented
   * path().
   */
  get_collection_tree(collections: CollectionView[]): CollectionViewTree;
}

/**
 * The flow a request belongs to.
 *
 * Used for domain separation, so that a response produced for one
 * connector can't be accepted by a pending request of another.
 */
export enum Connector {
  /**
   * WebAuthn assertion in the browser, e.g. for login with passkey.
   */
  WebAuthnAssertion = 0,
}

/**
 * Tells you which cryptographic algorithms to use for the current account and environment.
 *
 * Some environments are restricted in which algorithms they may use — for example, government
 * (FedRAMP) deployments must use FIPS-approved algorithms. Ask this client which algorithm to use
 * instead of picking one yourself, so the choice stays correct as those rules change.
 */
export class CryptoCipherSuiteClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Returns the KDF a new account should use in the current environment.
   *
   * In a FIPS (gov) environment the FIPS-approved PBKDF2 is used; otherwise the modern Argon2id
   * default.
   */
  default_kdf_for_new_account(): Kdf;
  /**
   * Returns whether the given KDF is allowed in the current environment.
   *
   * Intended for surfaces that let a user pick a KDF (e.g. the Change KDF settings screen): the
   * caller can validate or filter the options it offers. In a FIPS (gov) environment only PBKDF2
   * is allowed; otherwise every supported KDF is allowed.
   */
  is_kdf_compliant(kdf: Kdf): boolean;
}

/**
 * A client for the crypto operations.
 */
export class CryptoClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * A stop gap-solution for decrypting with the local user data key, until the WASM client's
   * password generator history encryption and email forwarders encryption is fully migrated to
   * SDK.
   */
  decrypt_with_local_user_data_key(encrypted_plaintext: string): string;
  /**
   * Stops unlock from running local state migrations: the V1 to V2 PIN migration and the
   * ephemeral PIN envelope reseal.
   *
   * For applications running several clients for one user at once, e.g. a browser extension's
   * popups next to its background. Concurrent migrations race on the same state, so all but one
   * client should call this.
   */
  disable_local_unlock_migrations(): void;
  /**
   * A stop gap-solution for encrypting with the local user data key, until the WASM client's
   * password generator history encryption and email forwarders encryption is fully migrated to
   * SDK.
   */
  encrypt_with_local_user_data_key(plaintext: string): string;
  /**
   * Protects the current user key with the provided PIN. The result can be stored and later
   * used to initialize another client instance by using the PIN and the PIN key with
   * `initialize_user_crypto`.
   */
  enroll_pin(pin: string): EnrollPinResponse;
  /**
   * Protects the current user key with the provided PIN. The result can be stored and later
   * used to initialize another client instance by using the PIN and the PIN key with
   * `initialize_user_crypto`. The provided pin is encrypted with the user key.
   */
  enroll_pin_with_encrypted_pin(encrypted_pin: string): EnrollPinResponse;
  /**
   * Takes a raw key and returns the corresponding key id. This is used for the biometrics
   * subsystem and should be removed after moving over biometric management to the SDK.
   */
  static get_key_id_for_symmetric_key(key: Uint8Array | number[]): Uint8Array | undefined;
  /**
   * ⚠️⚠️⚠️ HAZMAT WARNING: DO NOT USE THIS ⚠️⚠️⚠️
   *
   * Get the uses's decrypted encryption key. Note: It's very important
   * to keep this key safe, as it can be used to decrypt all of the user's data. It is
   * only permitted to use for a transition period where side effects such as biometrics
   * and never-lock are set from within the client code.
   */
  get_user_encryption_key(): Promise<B64>;
  /**
   * Initialization method for the organization crypto. Needs to be called after
   * `initialize_user_crypto` but before any other crypto operations.
   */
  initialize_org_crypto(req: InitOrgCryptoRequest): Promise<void>;
  /**
   * Initialization method for the user crypto. Needs to be called before any other crypto
   * operations.
   */
  initialize_user_crypto(req: InitUserCryptoRequest): Promise<void>;
  /**
   * Create the data necessary to update the user's kdf settings. The user's encryption key is
   * re-encrypted for the password under the new kdf settings. This returns the re-encrypted
   * user key and the new password hash but does not update sdk state.
   *
   * Note: This is deprecated. Please use the user-crypto-management client instead.
   */
  make_update_kdf(password: string, kdf: Kdf): Promise<UpdateKdfResponse>;
  /**
   * Re-initialize the user's cryptographic state during an unlock session.
   *
   * Requires the SDK to be unlocked. Replaces the in-memory account
   * cryptographic state with the provided one, and upgrades the active user key from V1 to V2.
   */
  reinit_user_crypto(req: ReinitUserCryptoRequest): Promise<void>;
}

/**
 * Client for the key management work that runs on every sync.
 */
export class CryptoSyncHandlerClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Runs the key management sync work. Call this after each sync, once the user's cryptographic
   * state has been applied.
   */
  on_sync(data: CryptoSyncData): Promise<void>;
}

/**
 * Client for emergency access operations, performed as the grantor or the grantee.
 */
export class EmergencyAccessClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Accepts an emergency access invite with the `token` from the invite email. Step 2 of the
   * setup; the grantor confirms next.
   *
   * Called by the grantee.
   */
  accept(emergency_access_id: EmergencyAccessId, token: string): Promise<void>;
  /**
   * Approves the grantee's access request before the wait time passes.
   *
   * Called by the grantor.
   */
  approve(emergency_access_id: EmergencyAccessId): Promise<void>;
  /**
   * Shares the current user's user key with the grantee. Step 3 of the setup.
   *
   * `grantee_public_key` is the base64 SPKI DER public key the user verified through the
   * grantee's fingerprint. It is never fetched here, so an unverified key can't slip in.
   *
   * Called by the grantor.
   */
  confirm(emergency_access_id: EmergencyAccessId, grantee_public_key: B64): Promise<void>;
  /**
   * Deletes an emergency access.
   *
   * Called by either the grantor or the grantee.
   */
  delete(emergency_access_id: EmergencyAccessId): Promise<void>;
  /**
   * Fetches an emergency access the current user granted.
   *
   * Called by the grantor.
   */
  get(emergency_access_id: EmergencyAccessId): Promise<GranteeEmergencyAccess>;
  /**
   * Fetches the policies of the organizations the grantor owns, to enforce them on the new
   * master password during a takeover.
   *
   * The server only returns policies when the grantor owns an organization: other members are
   * removed from their organizations on takeover, so their policies don't apply.
   *
   * Called by the grantee.
   */
  get_grantor_policies(emergency_access_id: EmergencyAccessId): Promise<Policy[]>;
  /**
   * Requests access to the grantor's account. Access is granted once the grantor approves or
   * the wait time passes.
   *
   * Called by the grantee.
   */
  initiate(emergency_access_id: EmergencyAccessId): Promise<void>;
  /**
   * Invites `grantee_email` to become a trusted emergency contact. Step 1 of the setup; the
   * grantee accepts next.
   *
   * Called by the grantor.
   */
  invite(grantee_email: string, type: EmergencyAccessType, wait_time_days: number): Promise<void>;
  /**
   * Lists the emergency accesses granted to the current user, one per grantor.
   *
   * Called by the grantee.
   */
  list_granted(): Promise<GrantorEmergencyAccess[]>;
  /**
   * Lists the emergency accesses the current user granted, one per trusted contact.
   *
   * Called by the grantor.
   */
  list_trusted(): Promise<GranteeEmergencyAccess[]>;
  /**
   * Re-sends the invite email of an emergency access the grantee has not accepted yet.
   *
   * Called by the grantor.
   */
  reinvite(emergency_access_id: EmergencyAccessId): Promise<void>;
  /**
   * Rejects the grantee's access request.
   *
   * Called by the grantor.
   */
  reject(emergency_access_id: EmergencyAccessId): Promise<void>;
  /**
   * Sets a new master password on the grantor's account of an approved takeover emergency
   * access.
   *
   * `grantor_email` is used as salt when the server doesn't return one.
   *
   * Called by the grantee.
   */
  takeover(
    emergency_access_id: EmergencyAccessId,
    new_password: string,
    grantor_email: string,
  ): Promise<void>;
  /**
   * Changes the access type and wait time of an emergency access.
   *
   * Called by the grantor.
   */
  update(
    emergency_access_id: EmergencyAccessId,
    type: EmergencyAccessType,
    wait_time_days: number,
  ): Promise<void>;
  /**
   * Fetches and decrypts the grantor's vault items of an approved view-only emergency access.
   */
  view_vault_items(emergency_access_id: EmergencyAccessId): Promise<DecryptCipherResult>;
}

/**
 * Where an emergency access is in its lifecycle.
 */
export enum EmergencyAccessStatus {
  /**
   * The grantor invited the grantee.
   */
  Invited = 0,
  /**
   * The grantee accepted the invite.
   */
  Accepted = 1,
  /**
   * The grantor shared their user key with the grantee.
   */
  Confirmed = 2,
  /**
   * The grantee requested access and is waiting for approval or the wait time to pass.
   */
  RecoveryInitiated = 3,
  /**
   * Access was granted to the grantee.
   */
  RecoveryApproved = 4,
}

/**
 * What the grantee may do once access is granted.
 */
export enum EmergencyAccessType {
  /**
   * The grantee may view the grantor's vault.
   */
  View = 0,
  /**
   * The grantee may reset the grantor's master password and take over the account.
   */
  Takeover = 1,
}

/**
 * Runs the encrypted migrations of the account.
 */
export class EncryptedMigratorClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Runs each migration once, in registration order. A failed migration does not stop the
   * others.
   *
   * Two runs at the same time can send the same changes to the server, so the caller must not
   * start a run before the previous run ends.
   */
  run_migrations(): Promise<void>;
}

export class ExporterClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Credential Exchange Format (CXF)
   *
   * *Warning:* Expect this API to be unstable, and it will change in the future.
   *
   * For use with Apple using [ASCredentialExportManager](https://developer.apple.com/documentation/authenticationservices/ascredentialexportmanager).
   * Ideally, the input should be immediately serialized from [ASImportableAccount](https://developer.apple.com/documentation/authenticationservices/asimportableaccount).
   */
  export_cxf(account: Account, ciphers: Cipher[]): string;
  export_organization_vault(
    collections: Collection[],
    ciphers: Cipher[],
    format: ExportFormat,
  ): string;
  export_vault(folders: Folder[], ciphers: Cipher[], format: ExportFormat): Promise<string>;
  /**
   * Credential Exchange Format (CXF)
   *
   * *Warning:* Expect this API to be unstable, and it will change in the future.
   *
   * For use with Apple using [ASCredentialExportManager](https://developer.apple.com/documentation/authenticationservices/ascredentialexportmanager).
   * Ideally, the input should be immediately serialized from [ASImportableAccount](https://developer.apple.com/documentation/authenticationservices/asimportableaccount).
   *
   * Each returned [`EncryptionContext`] carries the encrypted cipher along with the user it was
   * encrypted for and the id of the key it was wrapped under.
   */
  import_cxf(payload: string): EncryptionContext[];
}

/**
 * Represents the type of a [FieldView].
 */
export enum FieldType {
  /**
   * Text field
   */
  Text = 0,
  /**
   * Hidden text field
   */
  Hidden = 1,
  /**
   * Boolean field
   */
  Boolean = 2,
  /**
   * Linked field
   */
  Linked = 3,
}

/**
 * Where the client should upload the encrypted file bytes after [`SendClient::create_file_send`].
 */
export enum FileUploadType {
  /**
   * Upload directly to the TermiVault server via `POST /sends/{id}/file/{file_id}`.
   */
  Direct = 0,
  /**
   * Upload to an Azure Blob Storage pre-signed URL.
   */
  Azure = 1,
}

/**
 * A client for inspecting and refreshing feature flags.
 */
export class FlagsClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
}

/**
 * WASM client for reading Flight Recorder logs.
 *
 * The underlying buffer is global (initialized in [`init_sdk`](crate::init_sdk)),
 * so this client is a stateless handle for WASM access.
 */
export class FlightRecorderClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Create a new `FlightRecorderClient`.
   */
  constructor();
  /**
   * Get the number of events in this context's buffer without reading their contents.
   */
  count(): number;
  /**
   * Read the Flight Recorder events for this client.
   *
   * In a context with forwarding enabled, requests the collector's events and appends this
   * context's IPC events and events not yet sent. If the collector cannot be reached or does
   * not answer before `abort_signal` fires, or within 5 seconds without a signal, only this
   * context's events are returned. Elsewhere, reads the local buffer.
   */
  read(abort_signal?: AbortSignal | null): Promise<FlightRecorderEvent[]>;
  /**
   * Ingest a single TypeScript-originated log event into the global buffer,
   * honoring the configured level floor.
   *
   * `timestamp` is milliseconds since the Unix epoch, supplied by the caller
   * (`Date.now()`).
   */
  write(timestamp: number, level: LogLevel, target: string, message: string): void;
}

/**
 * Wrapper for folder specific functionality.
 */
export class FoldersClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Create a new [Folder] and save it to the server.
   */
  create(request: FolderAddEditRequest): Promise<FolderView>;
  /**
   * Decrypt a [Folder] to [FolderView].
   */
  decrypt(folder: Folder): FolderView;
  /**
   * Decrypt a list of [Folder]s to a list of [FolderView]s.
   */
  decrypt_list(folders: Folder[]): FolderView[];
  /**
   * Edit the [Folder] and save it to the server.
   */
  edit(folder_id: FolderId, request: FolderAddEditRequest): Promise<FolderView>;
  /**
   * Encrypt a [FolderView] to a [Folder].
   */
  encrypt(folder_view: FolderView): Folder;
  /**
   * Get a specific [crate::Folder] by its ID from state and decrypt it to a [FolderView].
   */
  get(folder_id: FolderId): Promise<FolderView>;
  /**
   * Get all folders from state and decrypt them to a list of [FolderView].
   */
  list(): Promise<FolderView[]>;
}

export class GeneratorClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Generates a random passphrase.
   * A passphrase is a combination of random words separated by a character.
   * An example of passphrase is `correct horse battery staple`.
   *
   * The number of words and their case, the word separator, and the inclusion of
   * a number in the passphrase can be customized using the `input` parameter.
   *
   * # Examples
   *
   * ```
   * use bitwarden_core::Client;
   * use bitwarden_generators::{GeneratorClientsExt, PassphraseError, PassphraseGeneratorRequest};
   *
   * async fn test() -> Result<(), PassphraseError> {
   *     let input = PassphraseGeneratorRequest {
   *         num_words: 4,
   *         ..Default::default()
   *     };
   *     let passphrase = Client::new(None).generator().passphrase(input).unwrap();
   *     println!("{}", passphrase);
   *     Ok(())
   * }
   * ```
   */
  passphrase(input: PassphraseGeneratorRequest): string;
  /**
   * Generates a random password.
   *
   * The character sets and password length can be customized using the `input` parameter.
   *
   * # Examples
   *
   * ```
   * use bitwarden_core::Client;
   * use bitwarden_generators::{GeneratorClientsExt, PassphraseError, PasswordGeneratorRequest};
   *
   * async fn test() -> Result<(), PassphraseError> {
   *     let input = PasswordGeneratorRequest {
   *         lowercase: true,
   *         uppercase: true,
   *         numbers: true,
   *         length: 20,
   *         ..Default::default()
   *     };
   *     let password = Client::new(None).generator().password(input).unwrap();
   *     println!("{}", password);
   *     Ok(())
   * }
   * ```
   */
  password(input: PasswordGeneratorRequest): string;
  /**
   * Parses an HTML `passwordrules` attribute string into a [`PasswordGeneratorRequest`].
   *
   * The returned request can be passed to [`GeneratorClient::password`] to produce a
   * password that satisfies the website's declared constraints.
   */
  password_rules(rules: string): PasswordGeneratorRequest;
}

export enum IdentityLinkedIdType {
  Title = 400,
  MiddleName = 401,
  Address1 = 402,
  Address2 = 403,
  Address3 = 404,
  City = 405,
  State = 406,
  PostalCode = 407,
  Country = 408,
  Company = 409,
  Email = 410,
  Phone = 411,
  Ssn = 412,
  Username = 413,
  PassportNumber = 414,
  LicenseNumber = 415,
  FirstName = 416,
  LastName = 417,
  FullName = 418,
}

export class ImporterClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Import a KeePass KDBX (`.kdbx`) database and submit it to the server.
   *
   * Parses and decrypts the raw `.kdbx` bytes (unlocked with the password and/or key file),
   * encrypts the entries for the user's personal vault or the given organization, and submits
   * them to the import endpoint. Returns the counts of what was imported. Inputs larger than
   * 10 MiB are rejected with `KdbxFileTooLarge`.
   */
  import_kdbx(
    file: Uint8Array | number[],
    password: string | null | undefined,
    key_file: Uint8Array | number[] | null | undefined,
    options: ImportOptions,
  ): Promise<ImportSummary>;
  /**
   * The same import as [`ImporterClient::import_onepassword`], for JavaScript, which passes the
   * two-factor prompt as an object rather than a `&dyn` callback.
   */
  import_onepassword(
    credentials: Credentials,
    two_factor: OnePasswordTwoFactorUi,
    options: ImportOptions,
  ): Promise<OnePasswordImportSummary>;
  /**
   * The same import as [`ImporterClient::import_onepassword_sso`], for JavaScript, which passes
   * the callbacks as objects rather than `&dyn` references.
   */
  import_onepassword_sso(
    credentials: SsoCredentials,
    ui: OnePasswordSsoUi,
    options: ImportOptions,
  ): Promise<OnePasswordImportSummary>;
  /**
   * Asks 1Password how the account signs in: with the password and Secret Key, with SSO, or
   * either. It needs only the email and the sign-in address, so the UI can call it first and
   * then ask for the password and Secret Key or start
   * [`ImporterClient::import_onepassword_sso`]. Fails with
   * [`ImportError::OnePasswordInvalidEmail`] when 1Password refuses the email as malformed.
   */
  onepassword_sign_in_methods(
    username: string,
    sign_in_address: SignInAddress,
  ): Promise<SignInMethods>;
}

/**
 * An untyped IPC message received from another endpoint.
 */
export class IncomingMessage {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Create an incoming IPC message from raw payload bytes.
   */
  constructor(
    payload: Uint8Array | number[],
    destination: Endpoint,
    source: Source,
    topic?: string | null,
  );
  /**
   * Try to parse the payload as JSON.
   * @returns The parsed JSON value, or undefined if the payload is not valid JSON.
   */
  parse_payload_as_json(): any;
  /**
   * Serialized payload bytes.
   */
  get payload(): Uint8Array;
  /**
   * Serialized payload bytes.
   */
  set payload(value: Uint8Array | number[]);
  /**
   * Optional topic used for routing/dispatch.
   */
  get topic(): string | undefined;
  /**
   * Optional topic used for routing/dispatch.
   */
  set topic(value: string | null | undefined);
  /**
   * Destination endpoint that received this message.
   */
  destination: Endpoint;
  /**
   * Source that sent this message, with per-variant metadata.
   */
  source: Source;
}

export class IntoUnderlyingByteSource {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  cancel(): void;
  pull(controller: ReadableByteStreamController): Promise<any>;
  start(controller: ReadableByteStreamController): void;
  readonly autoAllocateChunkSize: number;
  readonly type: ReadableStreamType;
}

export class IntoUnderlyingSink {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  abort(reason: any): Promise<any>;
  close(): Promise<any>;
  write(chunk: any): Promise<any>;
}

export class IntoUnderlyingSource {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  cancel(): void;
  pull(controller: ReadableStreamDefaultController): Promise<any>;
}

/**
 * Client for organization invite link administrative (organization-key) operations: creating,
 * refreshing, updating, deleting, and inspecting invite links. Returned views carry the recovered
 * invite secret in their URL fragment.
 */
export class InviteLinkAdminClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new organization invite link.
   *
   * # Security
   * Only the sealed invite is posted to the server; the invite secret is never sent. It is
   * only carried in the returned view's URL fragment.
   */
  create(
    organization_id: OrganizationId,
    allowed_domains: string[],
    supports_confirmation: boolean,
  ): Promise<OrganizationInviteLinkView>;
  /**
   * Delete an existing invite link.
   */
  delete(organization_id: OrganizationId): Promise<void>;
  /**
   * Get an existing invite link.
   */
  get(organization_id: OrganizationId): Promise<OrganizationInviteLinkView | undefined>;
  /**
   * Refreshes an existing invite link.
   * This generates a new code and secret, invalidating any links already handed out.
   *
   * # Security
   * Only the sealed invite is posted to the server; the invite secret is never sent. It is
   * only carried in the returned view's URL fragment.
   */
  refresh(
    organization_id: OrganizationId,
    supports_confirmation: boolean,
  ): Promise<OrganizationInviteLinkView>;
  /**
   * Updates the allowed domains for an existing organization invite link.
   */
  update_allowed_domains(
    organization_id: OrganizationId,
    allowed_domains: string[],
  ): Promise<OrganizationInviteLinkView>;
  /**
   * Updates whether an existing invite link supports confirmation.
   *
   * If supports_confirmation is true, users gain immediate access to the organization.
   * If supports_confirmation is false, admins need to confirm all new users.
   *
   * Does not break the URL of the existing invite link: enabling confirmation re-seals the
   * organization key under the invite's existing invite key; disabling it strips that envelope.
   * Either way the invite key, code, and secret are left untouched, so links already handed out
   * stay valid. Use [`InviteLinkAdminClient::refresh`] instead when the code and secret must be
   * rotated.
   *
   * # Security
   * Only the re-sealed invite is posted to the server; the invite secret is never sent.
   */
  update_confirmation(
    organization_id: OrganizationId,
    supports_confirmation: boolean,
  ): Promise<OrganizationInviteLinkView>;
}

/**
 * Client for organization invite link operations.
 *
 * This is a thin entry point that exposes two focused sub-clients: [`InviteLinkAdminClient`] (via
 * [`admin`](Self::admin)) for administrator CRUD operations, and [`InviteLinkUserClient`] (via
 * [`user`](Self::user)) for invitee flows.
 */
export class InviteLinkClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Administrative (organization-key) invite link operations.
   */
  admin(): InviteLinkAdminClient;
  /**
   * Invitee (user) invite link operations.
   */
  user(): InviteLinkUserClient;
}

/**
 * Client for organization invite link invitee (user) operations: checking link status, validating
 * email eligibility, and accepting or self-confirming an invite.
 */
export class InviteLinkUserClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Accepts an organization invite for the current user, optionally enrolling into account
   * recovery (when `enroll_into_account_recovery` is set) and — when the invite supports
   * confirmation — self-confirming.
   *
   * # Errors
   * Server-reported failures are mapped onto typed variants: a `404` from any of the acceptance
   * endpoints becomes [`AcceptInviteLinkError::LinkNotFound`], and a `400` validation
   * problem becomes the variant matching its error code (or
   * [`AcceptInviteLinkError::Unknown`], carrying the server's English description, for an
   * unrecognized code). Responses in the legacy error format carry no code and remain
   * [`AcceptInviteLinkError::Api`].
   */
  accept_and_optionally_confirm(
    organization_id: OrganizationId,
    code: string,
    invite_secret: string,
    default_collection_name: string,
    enroll_into_account_recovery: boolean,
  ): Promise<void>;
  /**
   * Retrieves the status of an invite link.
   * Used to verify basic availability before attempting to accept.
   */
  get_status(
    organization_id: OrganizationId,
    code: string,
  ): Promise<OrganizationInviteLinkStatusView>;
  /**
   * Returns whether the given email address is in the allowed domains for an invite link.
   */
  is_email_allowed(organization_id: OrganizationId, code: string, email: string): Promise<boolean>;
}

/**
 * JavaScript wrapper around the IPC client. For more information, see the
 * [`IpcClient`] trait documentation.
 */
export class IpcClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  broadcast(
    group: BroadcastGroup,
    payload: Uint8Array | number[],
    topic?: string | null,
  ): Promise<IpcEndpointSendResult[]>;
  isRunning(): boolean;
  /**
   * Create a new `IpcClient` instance with a client-managed session repository for saving
   * sessions using State Provider.
   */
  static newWithClientManagedSessions(
    communication_provider: IpcCommunicationBackend,
    session_repository: IpcSessionRepository,
  ): IpcClient;
  /**
   * Create a new `IpcClient` instance with an in-memory session repository for saving
   * sessions within the SDK.
   */
  static newWithSdkInMemorySessions(communication_provider: IpcCommunicationBackend): IpcClient;
  send(message: OutgoingMessage): Promise<void>;
  start(abort_signal?: AbortSignal | null): Promise<void>;
  subscribe(): Promise<IpcClientSubscription>;
}

/**
 * JavaScript wrapper around the IPC client subscription. For more information, see the
 * [IpcClientSubscription] documentation.
 */
export class IpcClientSubscription {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  receive(abort_signal?: AbortSignal | null): Promise<IncomingMessage>;
}

/**
 * JavaScript implementation of the `CommunicationBackend` trait for IPC communication.
 */
export class IpcCommunicationBackend {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new instance of the JavaScript communication backend.
   */
  constructor(sender: IpcCommunicationBackendSender);
  /**
   * Used by JavaScript to provide an incoming message to the IPC framework.
   */
  receive(message: IncomingMessage): void;
}

export enum LogLevel {
  Trace = 0,
  Debug = 1,
  Info = 2,
  Warn = 3,
  Error = 4,
}

/**
 * Client for authenticating TermiVault users.
 *
 * Handles unauthenticated operations to obtain access tokens from the Identity API.
 * After successful authentication, use the returned tokens to create an authenticated core client.
 *
 * # Lifecycle
 *
 * 1. Create `LoginClient` via `AuthClient`
 * 2. Call login method
 * 3. Use returned tokens with authenticated core client
 *
 * # Password Login Example
 *
 * ```rust,no_run
 * # use bitwarden_auth::{AuthClient, login::login_via_password::PasswordLoginRequest};
 * # use bitwarden_auth::login::models::{LoginRequest, LoginDeviceRequest, LoginResponse};
 * # use bitwarden_core::{Client, DeviceType};
 * # async fn example(email: String, password: String) -> Result<(), Box<dyn std::error::Error>> {
 * // Create auth client
 * let client = Client::new(None);
 * let auth_client = AuthClient::new(client);
 *
 * // Create login client, sharing the same backing client
 * let login_client = auth_client.login();
 *
 * // Get user's KDF config
 * let prelogin = login_client.get_password_prelogin(email.clone()).await?;
 *
 * // Login with credentials
 * let response = login_client.login_via_password(PasswordLoginRequest {
 *     login_request: LoginRequest {
 *         client_id: "connector".to_string(),
 *         device: LoginDeviceRequest {
 *             device_type: DeviceType::SDK,
 *             device_identifier: "device-id".to_string(),
 *             device_name: "My Device".to_string(),
 *             device_push_token: None,
 *         },
 *     },
 *     email,
 *     password,
 *     prelogin_response: prelogin,
 * }).await?;
 *
 * // Use tokens from response for authenticated requests
 * match response {
 *     LoginResponse::Authenticated(success) => {
 *         let access_token = success.access_token;
 *         // Use access_token for authenticated requests
 *     }
 * }
 * # Ok(())
 * # }
 * ```
 */
export class LoginClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Retrieves the data required before authenticating with a password.
   * This includes the user's KDF configuration needed to properly derive the master key.
   */
  get_password_prelogin(email: string): Promise<PasswordPreloginResponse>;
  /**
   * Authenticates a user via email and master password.
   *
   * Derives the master password hash using KDF settings from prelogin, then sends
   * the authentication request to obtain access tokens and vault keys.
   */
  login_via_password(request: PasswordLoginRequest): Promise<LoginResponse>;
}

export enum LoginLinkedIdType {
  Username = 100,
  Password = 101,
}

/**
 * Handle to the host system's Unified Endpoint Management profile.
 *
 * The host application constructs one of these at boot and pushes profiles into it, and hands its
 * [`cell`](ManagedSettingsClient::cell) to
 * [`bitwarden_core::ClientBuilder::with_managed_profile`] so the SDK reads the same profile.
 * Clones share the underlying profile, so an update pushed through one clone is observed by all of
 * them.
 */
export class ManagedSettingsClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Fresh handle with no active profile. The host should call this once at boot.
   */
  constructor();
  /**
   * Raw JSON-encoded value for `key`, if a value is present.
   */
  get(key: string): string | undefined;
  /**
   * Returns `true` if `key` is present in the active profile.
   */
  is_managed(key: string): boolean;
  /**
   * Replace the active profile. Clear the profile with `None`.
   */
  update_profile(profile?: ManagementProfile | null): void;
}

/**
 * The method used to decrypt organization member data.
 */
export enum MemberDecryptionType {
  /**
   * Decryption using the user's master password.
   */
  MasterPassword = 0,
  /**
   * Decryption via Key Connector.
   */
  KeyConnector = 1,
  /**
   * Decryption via Trusted Device Encryption.
   */
  TrustedDeviceEncryption = 2,
}

/**
 * Client for managing the cryptographic state of the user's organizations.
 */
export class OrganizationCryptoManagementClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Records the key id of each organization key that the server does not have.
   *
   * A failure for one organization does not stop the others. Returns
   * [`OrganizationKeyIdBackfillError::Api`] when any organization failed. Makes no API calls
   * when no organization needs a backfill.
   *
   * Returns [`OrganizationKeyIdBackfillError::NotUnlocked`] when the client is locked.
   */
  organization_key_id_backfill(): Promise<void>;
  /**
   * Returns the organizations whose key id the server does not have, and that this account can
   * record the key id for.
   *
   * Returns [`OrganizationKeyIdBackfillError::NotUnlocked`] when the client is locked.
   */
  organization_key_ids_needing_backfill(): Promise<OrganizationId[]>;
}

/**
 * Client for reading an organization's verified domains.
 */
export class OrganizationDomainsClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Returns the names of every domain the organization has claimed and verified, for example
   * `example.com`.
   *
   * Domains that have been claimed but not yet verified are excluded, since the organization has
   * not proven ownership of them.
   *
   * Requires the Manage Users or Manage SSO permission. Prefer this over the full domains
   * endpoint when the DNS verification token and verification job metadata are not needed: the
   * full endpoint requires Manage SSO, and calling it without that permission returns a 401
   * that clients treat as an invalid access token, logging the user out.
   */
  get_verified_domains(organization_id: OrganizationId): Promise<string[]>;
}

/**
 * The membership status of a user within an organization.
 */
export enum OrganizationUserStatusType {
  /**
   * The user's access has been revoked. This may occur at any time from any other status.
   */
  Revoked = -1,
  /**
   * The user has been invited but has not yet accepted.
   */
  Invited = 0,
  /**
   * The user has accepted the invitation but has not yet been confirmed by an admin.
   */
  Accepted = 1,
  /**
   * The user has been confirmed by an admin and has full access.
   */
  Confirmed = 2,
  /**
   * The user has been staged for provisioning but has not yet been invited.
   */
  Staged = 3,
}

/**
 * The role of a user within an organization.
 */
export enum OrganizationUserType {
  /**
   * Full administrative control over the organization.
   */
  Owner = 0,
  /**
   * Administrative access with most management capabilities.
   */
  Admin = 1,
  /**
   * Standard organization member.
   */
  User = 2,
  /**
   * User with a customized set of permissions as indicated by [`Permissions`].
   */
  Custom = 4,
}

/**
 * Client for administering the members of an organization.
 */
export class OrganizationUsersManagementClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Re-sends the invitation email to the given invited members.
   *
   * Returns an `Err` if the entire request fails. Otherwise returns `Ok` containing success or
   * failure information for each member.
   */
  bulk_reinvite(
    organization_id: OrganizationId,
    organization_user_ids: OrganizationUserId[],
  ): Promise<OrganizationUserBulkResponse[]>;
  /**
   * Re-sends the invitation email to a single invited member.
   */
  reinvite(
    organization_id: OrganizationId,
    organization_user_id: OrganizationUserId,
  ): Promise<void>;
  /**
   * Sends invites to the given staged members, promoting them to invited and consuming a seat.
   *
   * Returns an `Err` if the entire request fails. Otherwise returns `Ok` containing success or
   * failure information for each member.
   */
  send_staged_invites(
    organization_id: OrganizationId,
    organization_user_ids: OrganizationUserId[],
  ): Promise<OrganizationUserBulkResponse[]>;
  /**
   * Re-encapsulates the account recovery keys of members who have upgraded to a V2 user key.
   *
   * A membership whose account recovery key or upgrade token is malformed or fails to decrypt
   * is sent to the server without a key. That unenrolls the member from account recovery and
   * drops a key that no longer opens the member's vault.
   *
   * Callers that filter a list of organizations should check
   * `can_administer_account_recovery_keys` first.
   */
  upgrade_pending_account_recovery_keys(organization_id: OrganizationId): Promise<void>;
}

/**
 * An untyped IPC message to be sent to another endpoint.
 */
export class OutgoingMessage {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Create an outgoing IPC message from raw payload bytes.
   */
  constructor(payload: Uint8Array | number[], destination: Endpoint, topic?: string | null);
  /**
   * Create a new message and encode the payload as JSON.
   */
  static new_json_payload(
    payload: any,
    destination: Endpoint,
    topic?: string | null,
  ): OutgoingMessage;
  /**
   * Serialized payload bytes.
   */
  get payload(): Uint8Array;
  /**
   * Serialized payload bytes.
   */
  set payload(value: Uint8Array | number[]);
  /**
   * Optional topic used for routing/dispatch.
   */
  get topic(): string | undefined;
  /**
   * Optional topic used for routing/dispatch.
   */
  set topic(value: string | null | undefined);
  /**
   * Destination endpoint for this message.
   */
  destination: Endpoint;
}

/**
 * The main entry point for the TermiVault SDK in WebAssembly environments
 */
export class PasswordManagerClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Initialize a new instance of the SDK client
   *
   * `managed_settings` is the host-owned handle onto the operating system's Unified Endpoint
   * Management profile. The client shares its profile, so profiles pushed after construction
   * are visible here. Pass a fresh `ManagedSettingsClient` where the host has no UEM source.
   */
  constructor(
    token_provider: any,
    settings: ClientSettings | null | undefined,
    managed_settings: ManagedSettingsClient,
  );
  /**
   * Auth related operations.
   */
  auth(): AuthClient;
  /**
   * Collection related operations.
   *
   * This is registered directly on the top-level client in addition to being nested under
   * [`vault`](Self::vault). Once consumers have migrated to this accessor, the nested one will
   * be removed.
   */
  collections(): CollectionsClient;
  /**
   * Crypto related operations.
   */
  crypto(): CryptoClient;
  /**
   * Crypto cipher suite operations.
   */
  crypto_cipher_suite(): CryptoCipherSuiteClient;
  /**
   * Key management operations that run on every sync.
   */
  crypto_sync_handler(): CryptoSyncHandlerClient;
  /**
   * Test method, echoes back the input
   */
  echo(msg: string): string;
  /**
   * Emergency access operations, performed as the grantee.
   */
  emergency_access(): EmergencyAccessClient;
  /**
   * Encrypted migrations that bring the account's keys and encrypted data to the current format.
   */
  encrypted_migrator(): EncryptedMigratorClient;
  /**
   * Exporter related operations.
   */
  exporters(): ExporterClient;
  /**
   * Constructs a specific client for generating passwords and passphrases
   */
  generator(): GeneratorClient;
  /**
   * Whether the client is in Gov Mode.
   */
  gov_mode(): boolean;
  /**
   * Test method, calls http endpoint
   */
  http_get(url: string): Promise<string>;
  /**
   * Importer related operations.
   */
  importers(): ImporterClient;
  /**
   * Organization invite link operations.
   */
  invite_link(): InviteLinkClient;
  /**
   * Key management state bridge operations.
   */
  km_state_bridge(): StateBridgeClient;
  /**
   * Administrator-enforced settings operations.
   */
  managed_settings(): ManagedSettingsClient;
  /**
   * Operations that manage the cryptographic state of the user's organizations.
   */
  organization_crypto_management(): OrganizationCryptoManagementClient;
  /**
   * Organization verified domain operations.
   */
  organization_domains(): OrganizationDomainsClient;
  /**
   * Organization member administration operations.
   */
  organization_users_management(): OrganizationUsersManagementClient;
  /**
   * Constructs a specific client for platform-specific functionality
   */
  platform(): PlatformClient;
  /**
   * Policy related operations.
   */
  policies(): PolicyClient;
  /**
   * Send sync handler operations.
   */
  send_sync_handler(): SendSyncHandlerClient;
  /**
   * Send related operations.
   */
  sends(): SendClient;
  /**
   * Test method, always throws an error
   */
  throw(msg: string): void;
  /**
   * Unlock related operations.
   */
  unlock(): UnlockClient;
  /**
   * User crypto management related operations.
   */
  user_crypto_management(): UserCryptoManagementClient;
  /**
   * Vault item related operations.
   */
  vault(): VaultClient;
  /**
   * Returns the current SDK version
   */
  version(): string;
}

/**
 * Sub-client for configuring PIN unlock behavior.
 */
export class PinSettingsClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Returns the configured PIN lock type, if a PIN lock is set.
   */
  get_lock_type(): Promise<PinLockType | undefined>;
  /**
   * Returns the currently configured PIN, if available.
   */
  get_pin(): Promise<string | undefined>;
  /**
   * Returns the number of characters in the PIN, readable while locked, e.g. so the lock screen
   * can try the PIN as soon as it is fully typed. `None` when no PIN is set, or for a PIN set
   * before its length was stored that hasn't unlocked since.
   */
  get_pin_length(): Promise<number | undefined>;
  /**
   * Returns the current status of PIN unlock
   */
  get_status(): Promise<PinUnlockStatus>;
  /**
   * Sets or updates the account PIN and stores the corresponding unlock state.
   *
   * The `lock_type` determines how PIN unlock behaves for this account.
   * Returns an error when the PIN-protected state cannot be persisted.
   */
  set_pin(pin: string, lock_type: PinLockType): Promise<void>;
  /**
   * Unenrolls from PIN-based unlock
   */
  unset_pin(): Promise<void>;
  /**
   * Validates whether `pin` matches the currently configured unlock PIN.
   */
  validate_pin(pin: string): Promise<boolean>;
}

export class PlatformClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Load feature flags into the client
   */
  load_flags(flags: FeatureFlags): Promise<void>;
  state(): StateClient;
}

/**
 * Client for policy domain operations.
 *
 * Obtained via [`PoliciesClientExt::policies`] on a [`Client`].
 */
export class PolicyClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Filter policies of the given type for the current user.
   */
  filter_by_type(
    policies: Policy[],
    organization_user_policy_contexts: OrganizationUserPolicyContext[],
    policy_type: PolicyType,
  ): Policy[];
  /**
   * Evaluate enforcement of the given policy type across all organizations,
   * returning type-erased decisions for the FFI boundary.
   *
   * Not yet intended for consumer use: exposed across the FFI boundary for
   * testing and iteration only. Use [`filter_by_type`](Self::filter_by_type) for now.
   */
  get_all_enforced(
    policy_type: PolicyType,
    policies: Policy[],
    organization_user_policy_contexts: OrganizationUserPolicyContext[],
  ): PolicyDecisionErased[];
  /**
   * Evaluate enforcement of the given policy type for a single organization,
   * returning a type-erased decision for the FFI boundary.
   *
   * Not yet intended for consumer use: exposed across the FFI boundary for
   * testing only. Use [`filter_by_type`](Self::filter_by_type) for now.
   */
  get_enforced(
    policy_type: PolicyType,
    organization_id: OrganizationId,
    policies: Policy[],
    organization_user_policy_contexts: OrganizationUserPolicyContext[],
  ): PolicyDecisionErased;
}

/**
 * The type of an organization policy.
 *
 * The integer value matches the server's wire format.
 */
export enum PolicyType {
  /**
   * Requires members to have two-step login enabled on their account.
   */
  TwoFactorAuthentication = 0,
  /**
   * Sets minimum requirements for members' master passwords.
   */
  MasterPassword = 1,
  /**
   * Sets minimum requirements for the password generator.
   */
  PasswordGenerator = 2,
  /**
   * Restricts members to being part of a single organization.
   */
  SingleOrg = 3,
  /**
   * Requires members to authenticate with single sign-on.
   */
  RequireSso = 4,
  /**
   * Forces newly added or cloned items to be owned by the organization rather than the
   * member's personal vault. Also enables My Items functionality.
   */
  OrganizationDataOwnership = 5,
  /**
   * Disables the ability to create and edit TermiVault Sends.
   *
   * Superseded by [`SendControls`](Self::SendControls) when the
   * `pm-31885-send-controls` feature flag is active.
   */
  DisableSend = 6,
  /**
   * Sets restrictions or defaults for TermiVault Sends.
   *
   * Superseded by [`SendControls`](Self::SendControls) when the
   * `pm-31885-send-controls` feature flag is active.
   */
  SendOptions = 7,
  /**
   * Allows administrators to recover member accounts.
   */
  ResetPassword = 8,
  /**
   * Sets the maximum allowed vault timeout for members.
   */
  MaximumVaultTimeout = 9,
  /**
   * Disables members' ability to export their personal vault.
   */
  DisablePersonalVaultExport = 10,
  /**
   * Activates autofill on page load in the browser extension.
   */
  ActivateAutofill = 11,
  /**
   * Automatically logs members into apps using single sign-on.
   */
  AutomaticAppLogIn = 12,
  /**
   * Removes members' access to the free TermiVault Families sponsorship benefit.
   */
  FreeFamiliesSponsorship = 13,
  /**
   * Prevents members from unlocking the app with a PIN.
   */
  RemoveUnlockWithPin = 14,
  /**
   * Restricts the item types that members can create.
   */
  RestrictedItemTypes = 15,
  /**
   * Sets the default URI match detection strategy for autofill.
   */
  UriMatchDefaults = 16,
  /**
   * Sets the default behavior for the autotype feature.
   */
  AutotypeDefaultSetting = 17,
  /**
   * Automatically confirms invited users into the organization.
   */
  AutomaticUserConfirmation = 18,
  /**
   * Blocks account creation for users with email addresses on claimed domains.
   */
  BlockClaimedDomainAccountCreation = 19,
  /**
   * Displays an organization-configured banner message to members in their vault.
   */
  OrganizationUserNotification = 20,
  /**
   * Configures Send-related behavior: disabling Sends, email visibility, access controls,
   * Send types, and deletion.
   *
   * Supersedes [`DisableSend`](Self::DisableSend) and [`SendOptions`](Self::SendOptions) when
   * the `pm-31885-send-controls` feature flag is active on the server.
   */
  SendControls = 21,
  /**
   * Enables the Fill Assist targeting-rules autofill engine as the default for members who
   * have not explicitly set their Fill Assist preference, and optionally overrides the default
   * rules feed URL.
   */
  FillAssist = 22,
  /**
   * Enables AutoType GA policy for members who have not explicitly set their AutoType GA
   * preference.
   */
  AutotypeGaPolicy = 23,
}

/**
 * The subscription tier of an organization.
 */
export enum ProductTierType {
  /**
   * Free tier with limited features.
   */
  Free = 0,
  /**
   * Families plan for personal use.
   */
  Families = 1,
  /**
   * Teams plan for small organizations.
   */
  Teams = 2,
  /**
   * Enterprise plan with full features.
   */
  Enterprise = 3,
  /**
   * Starter tier for small teams.
   */
  TeamsStarter = 4,
}

/**
 * The type of provider.
 */
export enum ProviderType {
  /**
   * Managed Service Provider - sells and manages its clients' TermiVault organizations.
   */
  Msp = 0,
  /**
   * Reseller partner - sells TermiVault to its clients but does not have any administrative
   * access.
   */
  Reseller = 1,
  /**
   * Business unit provider - used to manage multiple organizations which form part of a single
   * large enterprise.
   */
  BusinessUnit = 2,
}

/**
 * This module represents a stopgap solution to provide access to primitive crypto functions for JS
 * clients. It is not intended to be used outside of the JS clients and this pattern should not be
 * proliferated. It is necessary because we want to use SDK crypto prior to the SDK being fully
 * responsible for state and keys.
 */
export class PureCrypto {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Decapsulates (decrypts) a symmetric key using an decapsulation-key/private-key in PKCS8
   * DER format. Note: This is unsigned, so the sender's authenticity cannot be verified by the
   * recipient.
   */
  static decapsulate_key_unsigned(
    encapsulated_key: string,
    decapsulation_key: Uint8Array | number[],
  ): Uint8Array;
  static decrypt_user_key_with_master_password(
    encrypted_user_key: string,
    master_password: string,
    email: string,
    kdf: Kdf,
  ): Uint8Array;
  /**
   * Derive output of the KDF for a [bitwarden_crypto::Kdf] configuration.
   */
  static derive_kdf_material(
    password: Uint8Array | number[],
    salt: Uint8Array | number[],
    kdf: Kdf,
  ): Uint8Array;
  /**
   * Encapsulates (encrypts) a symmetric key using an public-key/encapsulation-key
   * in SPKI format, returning the encapsulated key as a string. Note: This is unsigned, so
   * the sender's authenticity cannot be verified by the recipient.
   */
  static encapsulate_key_unsigned(
    shared_key: Uint8Array | number[],
    encapsulation_key: Uint8Array | number[],
  ): string;
  static encrypt_user_key_with_master_password(
    user_key: Uint8Array | number[],
    master_password: string,
    email: string,
    kdf: Kdf,
  ): string;
  static make_aes256_cbc_hmac_key(): SymmetricKey;
  static make_user_key_aes256_cbc_hmac(): Uint8Array;
  /**
   * Generates a new v4 UUID using a cryptographically secure random number generator
   */
  static new_guid(): string;
  /**
   * Generates a cryptographically secure random number between the given min and max
   * (inclusive).
   */
  static random_number(min: number, max: number): number;
  /**
   * Decrypts data using RSAES-OAEP with SHA-1
   * HAZMAT WARNING: Do not use outside of implementing cryptofunctionservice
   */
  static rsa_decrypt_data(
    encrypted_data: Uint8Array | number[],
    private_key: Uint8Array | number[],
  ): Uint8Array;
  /**
   * Encrypts data using RSAES-OAEP with SHA-1
   * HAZMAT WARNING: Do not use outside of implementing cryptofunctionservice
   */
  static rsa_encrypt_data(
    plain_data: Uint8Array | number[],
    public_key: Uint8Array | number[],
  ): Uint8Array;
  /**
   * Given a decrypted private RSA key PKCS8 DER this
   * returns the corresponding public RSA key in DER format.
   * HAZMAT WARNING: Do not use outside of implementing cryptofunctionservice
   */
  static rsa_extract_public_key(private_key: Uint8Array | number[]): Uint8Array;
  /**
   * Generates a new RSA key pair and returns the private key
   * HAZMAT WARNING: Do not use outside of implementing cryptofunctionservice
   */
  static rsa_generate_keypair(): Uint8Array;
  /**
   * DEPRECATED: Use `symmetric_decrypt_string` instead.
   * Cleanup ticket: <https://bitwarden.atlassian.net/browse/PM-21247>
   */
  static symmetric_decrypt(enc_string: string, key: Uint8Array | number[]): string;
  /**
   * DEPRECATED: Use `symmetric_decrypt_filedata` instead.
   * Cleanup ticket: <https://bitwarden.atlassian.net/browse/PM-21247>
   */
  static symmetric_decrypt_array_buffer(
    enc_bytes: Uint8Array | number[],
    key: Uint8Array | number[],
  ): Uint8Array;
  static symmetric_decrypt_bytes(enc_string: string, key: Uint8Array | number[]): Uint8Array;
  static symmetric_decrypt_filedata(
    enc_bytes: Uint8Array | number[],
    key: Uint8Array | number[],
  ): Uint8Array;
  static symmetric_decrypt_string(enc_string: string, key: Uint8Array | number[]): string;
  /**
   * DEPRECATED: Only used by send keys
   */
  static symmetric_encrypt_bytes(plain: Uint8Array | number[], key: Uint8Array | number[]): string;
  static symmetric_encrypt_filedata(
    plain: Uint8Array | number[],
    key: Uint8Array | number[],
  ): Uint8Array;
  static symmetric_encrypt_string(plain: string, key: Uint8Array | number[]): string;
  /**
   * Unwraps (decrypts) a wrapped PKCS8 DER encoded decapsulation (private) key using a symmetric
   * wrapping key.
   */
  static unwrap_decapsulation_key(
    wrapped_key: string,
    wrapping_key: Uint8Array | number[],
  ): Uint8Array;
  /**
   * Unwraps (decrypts) a wrapped SPKI DER encoded encapsulation (public) key using a symmetric
   * wrapping key.
   */
  static unwrap_encapsulation_key(
    wrapped_key: string,
    wrapping_key: Uint8Array | number[],
  ): Uint8Array;
  /**
   * Unwraps (decrypts) a wrapped symmetric key using a symmetric wrapping key, returning the
   * unwrapped key as a serialized byte array.
   */
  static unwrap_symmetric_key(wrapped_key: string, wrapping_key: Uint8Array | number[]): Uint8Array;
  /**
   * Wraps (encrypts) a PKCS8 DER encoded decapsulation (private) key using a symmetric wrapping
   * key,
   */
  static wrap_decapsulation_key(
    decapsulation_key: Uint8Array | number[],
    wrapping_key: Uint8Array | number[],
  ): string;
  /**
   * Wraps (encrypts) an SPKI DER encoded encapsulation (public) key using a symmetric wrapping
   * key. Note: Usually, a public key is - by definition - public, so this should not be
   * used. The specific use-case for this function is to enable rotateable key sets, where
   * the "public key" is not public, with the intent of preventing the server from being able
   * to overwrite the user key unlocked by the rotateable keyset.
   */
  static wrap_encapsulation_key(
    encapsulation_key: Uint8Array | number[],
    wrapping_key: Uint8Array | number[],
  ): string;
  /**
   * Wraps (encrypts) a symmetric key using a symmetric wrapping key, returning the wrapped key
   * as an EncString.
   */
  static wrap_symmetric_key(
    key_to_be_wrapped: Uint8Array | number[],
    wrapping_key: Uint8Array | number[],
  ): string;
}

/**
 * Client for initializing a user account.
 */
export class RegistrationClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Initializes a new cryptographic state for a user and posts it to the server;
   * enrolls the user to master password unlock.
   */
  post_keys_for_jit_password_registration(
    request: JitMasterPasswordRegistrationRequest,
  ): Promise<JitMasterPasswordRegistrationResponse>;
  /**
   * Initializes a new cryptographic state for a user and posts it to the server; enrolls the
   * user to key connector unlock.
   *
   * `accept_organization_invite` controls whether the server moves the organization
   * membership from Invited to Accepted. Send `false` for open-invite links so the membership
   * stays Invited for later Admin Console checks. Defaults to `true` when not set. Only used
   * when the `pm-34429-invite-link-auto-confirm` flag is on.
   */
  post_keys_for_key_connector_registration(
    key_connector_url: string,
    sso_org_identifier: string,
    accept_organization_invite?: boolean | null,
  ): Promise<KeyConnectorRegistrationResult>;
  /**
   * Initializes a new cryptographic state for a user and posts it to the server; enrolls in
   * admin password reset and finally enrolls the user to TDE unlock.
   */
  post_keys_for_tde_registration(request: TdeRegistrationRequest): Promise<TdeRegistrationResponse>;
  /**
   * Initializes new password-based cryptographic state for a user
   * and posts the state to the server
   */
  post_keys_for_user_password_registration(
    request: UserMasterPasswordRegistrationRequest,
  ): Promise<UserMasterPasswordRegistrationResponse>;
  /**
   * Seals an [`OpenOrgInvite`] into a [`SealedOpenOrgInvite`]. The returned
   * `sealed_data` is safe to place on the verification-email link; the returned
   * `high_entropy_secret` must stay client-side.
   */
  seal_open_org_invite_data(input: OpenOrgInvite): SealedOpenOrgInvite;
  /**
   * Unseals a [`SealedOpenOrgInvite`] back into an [`OpenOrgInvite`]. Returns
   * [`RegistrationError::Crypto`] if the paired secret does not match the sealed payload or
   * the payload has been tampered with.
   */
  unseal_open_org_invite_data(sealed: SealedOpenOrgInvite): OpenOrgInvite;
}

export enum RsaError {
  Decryption = 0,
  Encryption = 1,
  KeyParse = 2,
  KeySerialize = 3,
}

/**
 * Client exposing random-number generation to cross-platform bindings.
 */
export class SdkRandomNumberClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Construct a new client.
   */
  constructor();
  /**
   * Generate `len` cryptographically-secure random bytes.
   *
   * Returns [`GenBytesError::TooManyBytes`] if `len` exceeds 1 KiB. If you want over 1KiB of
   * randomness, please reconsider your design.
   */
  gen_bytes(len: number): Uint8Array;
  /**
   * Generate a cryptographically-secure random number in the range `[min, max]` (inclusive).
   *
   * Returns [`GenRangeError::InvalidRange`] if `min > max`.
   */
  gen_range(min: number, max: number): number;
  /**
   * Generate a random v4 UUID, sampled from a CRNG
   *
   * This has 122 random bits of entropy.
   */
  gen_uuid(): string;
}

export enum SecureNoteType {
  Generic = 0,
}

/**
 * The `SendAccessClient` is used to interact with the TermiVault API to get send access tokens.
 */
export class SendAccessClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Requests a new send access token.
   */
  request_send_access_token(request: SendAccessTokenRequest): Promise<SendAccessTokenResponse>;
}

export class SendClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Accesses a send, authenticated with a send access token.
   * The returned [SendAccessResponse] contains encrypted fields that must be decrypted
   * client-side using the key derived from the URL fragment.
   */
  access_send(access_token: string): Promise<SendAccessResponse>;
  /**
   * Create a new [Send] and save it to the server.
   */
  create(request: SendAddRequest): Promise<SendView>;
  /**
   * Create a new file [Send] and save it to the server.
   *
   * `file_buffer` is the *plaintext* file content. It is encrypted internally under the send key
   * derived for this send, and its ciphertext length is sent to the server as `file_length` so
   * the server can enforce storage quotas before the upload (matching the legacy client's
   * encrypt-then-create ordering).
   *
   * Returns the created send, the encrypted file bytes, and the metadata needed to upload them.
   * After calling this, hand [`CreateFileSendResponse::encrypted_file_buffer`] and the upload
   * metadata to [`SendClient::upload_send_file`].
   */
  create_file_send(
    request: SendAddRequest,
    file_buffer: Uint8Array | number[],
  ): Promise<CreateFileSendResponse>;
  /**
   * Decrypt a [`SendAccessResponse`] into a [`SendAccessView`].
   *
   * `key_b64` is the URL-safe-base64 send key from the trailing segment of the send URL
   * fragment (16 bytes when decoded) — the same form [`SendAccessKey::from_url_b64`] accepts
   *
   * This is a temporary function to support the transition to fully using the SDK for Send logic
   */
  static decrypt_send_access(key_b64: string, response: SendAccessResponse): SendAccessView;
  /**
   * Decrypt a [`Send`] into a [`SendView`].
   * This is a temporary function to support the transition to fully using the SDK for Send logic
   */
  decrypt_send(send: Send): SendView;
  /**
   * Delete a [Send] from the server and remove it from local state.
   */
  delete(send_id: SendId): Promise<void>;
  /**
   * Edit the [Send] and save it to the server.
   */
  edit(send_id: SendId, request: SendEditRequest): Promise<SendView>;
  /**
   * Encrypt a send with the provided key. This should only be used when rotating encryption
   * keys in the Web client.
   *
   * Until Typescript based key-rotation is removed after completing the rollout of sdk-based
   * key-rotation, this method must be provided the new symmetric key in base64 format. See
   * PM-23084
   */
  encrypt_send_for_rotation(send_view: SendView, new_key: B64): Promise<Send>;
  /**
   * Fetch a single [Send] by its ID from the server and persist it to local state.
   *
   * Unlike [`SendClient::get`], which only reads from local state, this makes a network request
   * and refreshes the locally stored copy. Returns the still-encrypted [Send] — matching what a
   * sync-notification diff needs to compare `revision_date` and update encrypted state without
   * a decrypt round-trip — rather than a [`SendView`](crate::SendView); callers that want the
   * decrypted form can pass the result to [`SendClient::decrypt`].
   */
  fetch(send_id: SendId): Promise<Send>;
  /**
   * Get a specific [Send] by its ID from state and decrypt it to a [SendView].
   */
  get(send_id: SendId): Promise<SendView>;
  /**
   * Gets file download data for a file send, authenticated with a send access token.
   */
  get_file_download_data(access_token: string, file_id: string): Promise<SendFileDownloadData>;
  /**
   * Get all sends from state and decrypt them to a list of [SendView].
   */
  list(): Promise<SendView[]>;
  /**
   * Remove the password from a [Send], saving the updated state to the server and local state.
   */
  remove_password(send_id: SendId): Promise<SendView>;
  /**
   * Renew the upload URL for a file [Send].
   *
   * Returns a fresh upload URL if the previous one has expired.
   */
  renew_file_upload_url(send_id: SendId, file_id: string): Promise<string>;
  /**
   * Retry any [Send] deletions that previously failed (e.g. while offline), removing each from
   * the pending queue once the server confirms it is gone.
   */
  retry_pending_deletions(): Promise<void>;
  /**
   * Upload the encrypted file data for a file [Send].
   *
   * `data` must be the encrypted file content (encrypted with the send key).
   * `encrypted_file_name` is the encrypted file name string from [`CreateFileSendResponse`].
   *
   * `file_upload_type` and `upload_url` come from [`CreateFileSendResponse`] and select the
   * upload backend:
   * - [`FileUploadType::Direct`] uploads directly to the TermiVault server via a multipart POST.
   *   The `upload_url` is ignored in this case (the direct endpoint is derived from the send and
   *   file IDs).
   * - [`FileUploadType::Azure`] `PUT`s the ciphertext to the pre-signed Azure Blob Storage
   *   `upload_url`. If that URL has expired, it is renewed once via
   *   [`SendClient::renew_file_upload_url`] and the upload is retried.
   */
  upload_send_file(
    send_id: SendId,
    file_id: string,
    encrypted_file_name: string,
    file_upload_type: FileUploadType,
    upload_url: string,
    data: Uint8Array | number[],
  ): Promise<void>;
}

/**
 * Indicates the version of Send data encryption that is being used
 */
export enum SendEncryptionType {
  /**
   * V1 encryption (field by field)
   */
  V1 = 1,
}

/**
 * Client dedicated to receiving (anonymously accessing) a Send.
 *
 * Receiving is the only Send operation that may target a different TermiVault instance than the
 * one the user is signed into: the target server is dictated by the Send link itself (e.g. a
 * self-hosted or other-region server). This client is therefore built from its own
 * [`ClientSettings`] and carries no user identity, tokens, or key store. Creating and editing
 * Sends never needs this, and should go through the regular
 * [`SendClient`](crate::SendClient).
 */
export class SendReceiveClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Create a receive client targeting the instance described by `settings`.
   */
  constructor(settings?: ClientSettings | null);
  /**
   * Accesses a send, authenticated with a send access token.
   * The returned [SendAccessResponse] contains encrypted fields that must be decrypted
   * with [`Self::decrypt_send_access`] using the key from the URL fragment.
   */
  access_send(access_token: string): Promise<SendAccessResponse>;
  /**
   * Decrypt a [`SendAccessResponse`] into a [`SendAccessView`] using the URL-safe-base64 send
   * key from the trailing segment of the send URL fragment.
   */
  decrypt_send_access(key_b64: string, response: SendAccessResponse): SendAccessView;
  /**
   * Decrypt a downloaded file-send blob using the URL-safe-base64 send key.
   */
  decrypt_send_access_file(key_b64: string, buffer: Uint8Array | number[]): Uint8Array;
  /**
   * Gets file download data for a file send, authenticated with a send access token.
   */
  get_file_download_data(access_token: string, file_id: string): Promise<SendFileDownloadData>;
  /**
   * Hash `password` with the URL-safe-base64 send key into the `password_hash_b64` credential
   * expected by [`Self::request_send_access_token`].
   */
  hash_send_password(key_b64: string, password: string): string;
  /**
   * Requests a send access token from the identity server of the instance this client targets.
   *
   * For a password-protected Send, the request's credentials carry the hash returned by
   * [`Self::hash_send_password`]. Minting the token here, rather than through a signed-in
   * client, guarantees it (and any password hash) is only ever sent to the server that hosts
   * the Send.
   */
  request_send_access_token(request: SendAccessTokenRequest): Promise<SendAccessTokenResponse>;
}

/**
 * Client for the Send sync handler, for callers that fetch sync data themselves (e.g. the Web
 * client) and only want the Send-persistence part of a sync run.
 */
export class SendSyncHandlerClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Persists the sends from a sync response. Call this after each sync.
   */
  on_sync(sends: Send[]): Promise<void>;
}

/**
 * The type of Send, either text, file, or item
 */
export enum SendType {
  /**
   * Text-based send
   */
  Text = 0,
  /**
   * File-based send
   */
  File = 1,
  /**
   * Item-based send
   */
  Item = 2,
}

/**
 * JavaScript wrapper for ServerCommunicationConfigClient
 *
 * This provides TypeScript access to the server communication configuration client,
 * allowing clients to check bootstrap requirements and retrieve cookies for HTTP requests.
 */
export class ServerCommunicationConfigClient {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new ServerCommunicationConfigClient with a JavaScript repository and platform API
   *
   * The repository should be backed by StateProvider (or equivalent
   * storage mechanism) for persistence.
   *
   * # Arguments
   *
   * * `repository` - JavaScript implementation of the repository interface
   * * `platform_api` - JavaScript implementation of the platform API interface
   */
  constructor(
    repository: ServerCommunicationConfigRepository,
    platform_api: ServerCommunicationConfigPlatformApi,
  );
  /**
   * Acquires a cookie from the platform and saves it to the repository
   *
   * This method calls the platform API to trigger cookie acquisition (e.g., browser
   * redirect to IdP), then validates and stores the acquired cookie in the repository.
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   *
   * # Errors
   *
   * Returns an error if:
   * - Cookie acquisition was cancelled by the user
   * - Server configuration doesn't support SSO cookies (Direct bootstrap)
   * - Acquired cookie name doesn't match expected name
   * - Repository operations fail
   */
  acquireCookie(domain: string): Promise<AcquiredCookie[]>;
  /**
   * Returns all cookies that should be included in requests to this server
   *
   * Returns an array of [cookie_name, cookie_value] pairs.
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   */
  cookies(domain: string): Promise<any>;
  /**
   * Retrieves the server communication configuration for a domain
   *
   * If no configuration exists, returns a default Direct bootstrap configuration.
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   *
   * # Errors
   *
   * Returns an error if the repository fails to retrieve the configuration.
   */
  getConfig(domain: string): Promise<ServerCommunicationConfig>;
  /**
   * Returns all cookies that should be included in requests to this server
   * and triggers cookie acquisition if needed
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   */
  getCookies(domain: string): Promise<AcquiredCookie[]>;
  /**
   * Determines if cookie bootstrapping is needed for this domain
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   */
  needsBootstrap(domain: string): Promise<boolean>;
  /**
   * Sets the server communication configuration using the domain from the config
   *
   * Extracts the `cookie_domain` from the `SsoCookieVendor` config and uses it as the
   * storage key. If the config is `Direct` or `cookie_domain` is not set, the call
   * is silently ignored.
   *
   * # Arguments
   *
   * * `config` - The server communication configuration to store
   *
   * # Errors
   *
   * Returns an error if the repository save operation fails
   */
  setCommunicationTypeV2(request: SetCommunicationTypeRequest): Promise<void>;
  /**
   * Sets the server communication configuration for a domain
   *
   * This method saves the provided communication configuration to the repository.
   * Typically called when receiving the `/api/config` response from the server.
   * Previously acquired cookies are preserved automatically.
   *
   * # Arguments
   *
   * * `domain` - The server domain (e.g., "vault.acme.com")
   * * `request` - The server communication configuration to store
   *
   * # Errors
   *
   * Returns an error if the repository save operation fails
   */
  setCommunicationType(domain: string, request: SetCommunicationTypeRequest): Promise<void>;
}

/**
 * Shared-unlock peer for WASM clients.
 */
export class SharedUnlockPeer {
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Creates a new shared-unlock peer
   */
  constructor(ipc_client: IpcClient, driver: SharedUnlockDriver);
  /**
   * Forwards a device event to the shared-unlock peer state machine.
   */
  handle_device_event(event: DeviceEvent): Promise<void>;
  /**
   * Sets which clients this peer shares one user's unlock state with. Defaults to none.
   */
  set_destinations(user_id: UserId, destinations: SharedUnlockClient[]): void;
  /**
   * Starts the shared-unlock peer
   */
  start(abort_controller?: AbortController | null): Promise<void>;
}

/**
 * Client for interacting with the key-management state bridge. This is used to read and write
 * state held by the clients
 */
export class StateBridgeClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Registers a the state bridge implementation provided by the host environment.
   */
  register_bridge_impl(bridge_impl: WasmStateBridge): void;
}

export class StateClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  register_client_managed_repositories(repositories: Repositories): void;
}

export class TotpClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Generates a TOTP code from a provided key
   *
   * # Arguments
   * - `key` - Can be:
   *     - A base32 encoded string
   *     - OTP Auth URI
   *     - Steam URI
   * - `time_ms` - Optional timestamp in milliseconds
   */
  generate_totp(key: string, time_ms?: number | null): TotpResponse;
}

/**
 * Client for unlocking and locking the vault in memory, and for minting session keys and
 * unlocking the vault with one.
 */
export class UnlockClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Clear the in-memory user and organization keys, retaining the client instance so that a
   * later [`UnlockClient::unlock`] re-unlocks it.
   *
   * On WASM, unlocking also copies the user key into client-held state through the
   * key-management state bridge, so locking clears it there as well. The in-memory keys are
   * cleared first, so the SDK is locked even if the state bridge call fails.
   */
  lock(): Promise<void>;
  /**
   * Unlock the client with the supplied unlock factor.
   *
   * [`UnlockMethod::Legacy`] initializes the user's crypto state from the request, as
   * `CryptoClient::initialize_user_crypto` does, and returns its errors as
   * [`UnlockError::EncryptionSettings`].
   *
   * If the client is already unlocked, this returns [`UnlockError::AlreadyUnlocked`] before
   * doing any work and leaves the client's keys untouched. The check only looks at whether a
   * user key is present: it does not check which key the client holds, or whether it belongs
   * to the user or account in the request.
   */
  unlock(method: UnlockMethod): Promise<void>;
}

export enum UriMatchType {
  Domain = 0,
  Host = 1,
  StartsWith = 2,
  Exact = 3,
  RegularExpression = 4,
  Never = 5,
}

/**
 * Client for managing the cryptographic machinery of a user account, including key-rotation.
 */
export class UserCryptoManagementClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Changes the account's KDF settings, and sets them on the server.
   */
  change_kdf(password: string, new_kdf: Kdf): Promise<void>;
  /**
   * Fetches the emergency access public keys for V1 emergency access memberships for the user.
   * These have to be trusted manually be the user before rotating.
   */
  get_untrusted_emergency_access_public_keys(): Promise<V1EmergencyAccessMembership[]>;
  /**
   * The organization and emergency access public keys the user has to confirm as trusted before
   * a key rotation.
   *
   * When the rotation creates a V2 upgrade token, the organization list is empty. Organization
   * admins update account recovery from that token, so the user confirms nothing. Every other
   * rotation returns one entry per organization the user is enrolled in for account recovery.
   *
   * Emergency access grantees always need a confirmation, because every rotation shares the new
   * user key with each of them.
   */
  get_untrusted_memberships(
    upgrade_token_action: UpgradeTokenAction,
  ): Promise<UntrustedMembershipsResponse>;
  /**
   * The organization public keys the user has to confirm as trusted before a key rotation.
   *
   * When the rotation creates a V2 upgrade token, the list is empty. Organization admins update
   * account recovery from that token, so the user confirms nothing. Every other rotation returns
   * one entry per organization the user is enrolled in for account recovery.
   */
  get_untrusted_organization_public_keys(
    upgrade_token_action: UpgradeTokenAction,
  ): Promise<V1OrganizationMembership[]>;
  /**
   * Migrates an initialized account to Key Connector unlock.
   *
   * Requires the client to be unlocked so the current user key is available in memory.
   */
  migrate_to_key_connector(key_connector_url: string): Promise<void>;
  /**
   * Combines a password change and user key rotation into a single request.
   *
   * Before rotating, this checks whether the user's public key encryption key pair needs
   * regeneration and fixes it if necessary. This ensures that key rotation can proceed even
   * if the existing private key is corrupt.
   *
   * A V1 user key stays V1 unless `force-upgrade-v2-encryption` is on.
   */
  password_change_and_rotate_user_keys(
    request: PasswordChangeAndRotateUserKeysRequest,
  ): Promise<void>;
  /**
   * Returns the PIN settings sub-client.
   */
  pin_settings(): PinSettingsClient;
  /**
   * Checks whether the user's public key encryption key pair needs regeneration, and if so,
   * generates a new key pair and submits it to the server.
   *
   * If regeneration is performed, the updated [`WrappedAccountCryptographicState`] is
   * persisted via the state bridge (when registered).
   *
   * Requires the client to be unlocked so the current user key is available in memory.
   * Only applicable to V1 encryption accounts.
   */
  regenerate_public_key_encryption_key_pair_if_needed(): Promise<boolean>;
  /**
   * Returns whether the client may prompt the user to migrate to v2 encryption.
   *
   * [`MigrationPermission::Wait`] means the user is still inside the two-week grace period and
   * the prompt must not be shown. [`MigrationPermission::Migrate`] means the grace period has
   * elapsed.
   *
   * The first call has a side effect: when no timestamp is stored, it writes
   * the current timestamp and returns [`MigrationPermission::Wait`]. The
   * window is therefore two weeks from the first call, not from login. A
   * client that never calls this method never opens the window.
   *
   * The SDK never clears the timestamp. Clearing is the client's decision
   * and resets the window. The timestamp is persisted so a user who logs out
   * often cannot avoid the prompt indefinitely.
   *
   * Panics when no state bridge is registered.
   */
  request_permission_to_migrate_to_v2(): Promise<MigrationPermission>;
  /**
   * Rotates the user's encryption keys without a password change.
   *
   * The server takes only a V2 account here. A V1 user is refused with
   * `RotateUserKeysError::UpgradeRequired` unless `force-upgrade-v2-encryption` is on.
   */
  rotate_user_keys(request: RotateUserKeysRequest): Promise<void>;
  /**
   * Checks whether the user's public key encryption key pair needs regeneration.
   *
   * Returns `true` if the key pair is missing, corrupt, or doesn't match the public key on
   * the server. Returns `false` if the key pair is valid or if regeneration is not applicable
   * (e.g., user key not available, V2 encryption account).
   */
  should_regenerate_public_key_encryption_key_pair(): Promise<boolean>;
  /**
   * Records the id of the user's current user key with the server, and stores it as the id the
   * server knows.
   *
   * Safe to call when no backfill is needed, but [`Self::user_key_id_needs_backfill`] avoids the
   * round trip.
   *
   * Requires the client to be unlocked so the current user key is available in memory.
   */
  user_key_id_backfill(): Promise<void>;
  /**
   * Returns whether the server is missing the id of the user's current user key.
   */
  user_key_id_needs_backfill(): Promise<boolean>;
}

export class VaultClient {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Attachment related operations.
   */
  attachments(): AttachmentsClient;
  /**
   * Cipher risk evaluation operations.
   */
  cipher_risk(): CipherRiskClient;
  /**
   * Cipher related operations.
   */
  ciphers(): CiphersClient;
  /**
   * Collection related operations.
   *
   * This nested accessor is kept for backwards compatibility. New callers should prefer the
   * `collections()` accessor registered directly on the top-level Password Manager client.
   */
  collections(): CollectionsClient;
  /**
   * Folder related operations.
   */
  folders(): FoldersClient;
  /**
   * TOTP related operations.
   */
  totp(): TotpClient;
}

/**
 * A request read by a connector page, held while the page produces the response.
 */
export class WebConnectorResponder {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  /**
   * Encrypts the response and returns the callback URL to navigate to. The responder can't be
   * used afterwards.
   */
  encrypt_response(response: Uint8Array | number[]): string;
  /**
   * Reads a request from the connector page's URL fragment, with or without the leading `#`.
   */
  static read_request(connector: Connector, fragment: string): WebConnectorResponder;
  /**
   * The initiator's request parameters.
   */
  request(): Uint8Array;
}

/**
 * Sends an `AutotypeGetCredentialsRequest` to the desktop render process, asking for the
 * credentials to autotype into the focused app. The response's `credentials` is empty when no
 * vault item matches.
 *
 * The response doesn't identify the app it's for. Keep the focused app's identity from before
 * sending the request, and confirm that app is still focused before typing. If it isn't, the user
 * has switched apps, and nothing should be typed.
 *
 * The render process must have called `registerAutotypeRenderHandlers` first. Otherwise the
 * request fails (for example, with a "no handler found" error) or waits until `abort_signal`
 * fires.
 *
 * There is no built-in timeout, so always pass `abort_signal` (for example
 * `AbortSignal.timeout(ms)`). Without one, the request never completes if the render process
 * doesn't respond.
 */
export function autotypeRequestGetCredentials(
  ipc_client: IpcClient,
  app: AutotypeRunningApp,
  abort_signal?: AbortSignal | null,
): Promise<AutotypeGetCredentialsResponse>;

/**
 * Asks the desktop main process which applications are currently running.
 *
 * An empty list could mean there are no apps running, or that the apps running
 * didn't have the matching data needed for use with Autotype.
 *
 * There is no built-in timeout: the request waits until main responds or `abort_signal` aborts,
 * so pass a signal (for example `AbortSignal.timeout(ms)`) when the wait needs a bound.
 */
export function autotypeRequestListRunningApps(
  ipc_client: IpcClient,
  abort_signal?: AbortSignal | null,
): Promise<AutotypeListRunningAppsResponse>;

/**
 * Sends an `AutotypeSetEnabledRequest` to the desktop main process and reports whether the
 * requested change was successful.
 *
 * There is no built-in timeout: the request waits until main responds or `abort_signal` aborts,
 * so pass a signal (for example `AbortSignal.timeout(ms)`) when the wait needs a bound.
 */
export function autotypeRequestSetEnabled(
  ipc_client: IpcClient,
  enabled: boolean,
  abort_signal?: AbortSignal | null,
): Promise<AutotypeSetEnabledResponse>;

/**
 * Sends an `AutotypeSetKeyboardShortcutRequest` to the desktop main process and reports whether
 * the requested shortcut was applied.
 *
 * There is no built-in timeout: the request waits until main responds or `abort_signal` aborts,
 * so pass a signal (for example `AbortSignal.timeout(ms)`) when the wait needs a bound.
 */
export function autotypeRequestSetKeyboardShortcut(
  ipc_client: IpcClient,
  shortcut: string[],
  abort_signal?: AbortSignal | null,
): Promise<AutotypeSetKeyboardShortcutResponse>;

/**
 * Make this context the Flight Recorder collector for its client, storing events from its
 * forwarders and answering their read requests.
 */
export function enableFlightRecorderCollection(
  ipc_client: IpcClient,
  role: FlightRecorderCollectorRole,
): Promise<void>;

/**
 * Make this context a Flight Recorder forwarder: send captured events, including those captured
 * so far, to the collector at `destination`. Events from the IPC stack itself stay local. Only
 * the first call has effect.
 */
export function enableFlightRecorderForwarding(ipc_client: IpcClient, destination: Endpoint): void;

/**
 * Generate a new SSH key pair
 *
 * # Arguments
 * - `key_algorithm` - The algorithm to use for the key pair
 *
 * # Returns
 * - `Ok(SshKey)` if the key was successfully generated
 * - `Err(KeyGenerationError)` if the key could not be generated
 */
export function generate_ssh_key(key_algorithm: KeyAlgorithm): SshKeyView;

/**
 * Convert a PCKS8 or OpenSSH encrypted or unencrypted private key
 * to an OpenSSH private key with public key and fingerprint
 *
 * # Arguments
 * - `imported_key` - The private key to convert
 * - `password` - The password to use for decrypting the key
 *
 * # Returns
 * - `Ok(SshKey)` if the key was successfully coneverted
 * - `Err(PasswordRequired)` if the key is encrypted and no password was provided
 * - `Err(WrongPassword)` if the password provided is incorrect
 * - `Err(Parsing)` if the key could not be parsed
 * - `Err(UnsupportedKeyType)` if the key type is not supported
 */
export function import_ssh_key(imported_key: string, password?: string | null): SshKeyView;

/**
 * Initialize the SDK. Must be called before using any other API.
 * Only the first invocation has effect; subsequent calls are ignored.
 *
 * - `log_level`: Minimum level for console output. Defaults to `Info`.
 * - `flight_recorder_level`: Minimum level for the flight recorder. Defaults to `Info`.
 * - `flight_recorder_buffer_size`: Ring-buffer capacity for the flight recorder. Defaults to 1000.
 *   Pass `0` to disable the flight recorder entirely.
 */
export function init_sdk(
  log_level?: LogLevel | null,
  flight_recorder_level?: LogLevel | null,
  flight_recorder_buffer_size?: number | null,
): void;

/**
 * Registers shared-unlock biometrics RPC handlers on the IPC client.
 */
export function ipcRegisterBiometricsHandlers(
  ipc_client: IpcClient,
  biometrics_unlock: BiometricsUnlock,
): Promise<void>;

/**
 * Registers a DiscoverHandler so that the client can respond to DiscoverRequests.
 */
export function ipcRegisterDiscoverHandler(
  ipc_client: IpcClient,
  response: DiscoverResponse,
): Promise<void>;

/**
 * Sends an `AuthenticateBiometrics` RPC request to the desktop renderer.
 */
export function ipcRequestAuthenticateBiometrics(
  ipc_client: IpcClient,
  abort_signal?: AbortSignal | null,
): Promise<boolean>;

/**
 * Sends a DiscoverRequest to the specified destination and returns the response.
 */
export function ipcRequestDiscover(
  ipc_client: IpcClient,
  destination: Endpoint,
  abort_signal?: AbortSignal | null,
): Promise<DiscoverResponse>;

/**
 * Sends a `GetBiometricsStatus` RPC request to the desktop renderer
 */
export function ipcRequestGetBiometricsStatus(
  ipc_client: IpcClient,
  user_id: UserId,
  abort_signal?: AbortSignal | null,
): Promise<BiometricsStatus>;

/**
 * Sends an `UnlockBiometrics` RPC request to the desktop renderer.
 */
export function ipcRequestUnlockBiometrics(
  ipc_client: IpcClient,
  user_id: UserId,
  abort_signal?: AbortSignal | null,
): Promise<UnlockBiometricsResponse>;

/**
 * This registers the Autotype handlers so the client responds to Autotype requests through
 * the `RawJsAutotypeDriver`. Call this on the desktop main process's IPC client.
 */
export function registerAutotypeHandlers(
  ipc_client: IpcClient,
  driver: AutotypeDriver,
): Promise<void>;

/**
 * This registers the Autotype handlers so the client responds to Autotype requests from the
 * main process through the `RawJsAutotypeRenderDriver`. Call this on the desktop render
 * process's IPC client.
 */
export function registerAutotypeRenderHandlers(
  ipc_client: IpcClient,
  driver: AutotypeRenderDriver,
): Promise<void>;
