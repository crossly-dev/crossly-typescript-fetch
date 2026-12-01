import { exists, mapValues } from '../../runtime.ts';
import {
  GetAccountIdentityVerificationResponseDataLastError,
  GetAccountIdentityVerificationResponseDataLastErrorFromJSON,
  GetAccountIdentityVerificationResponseDataLastErrorFromJSONTyped,
  GetAccountIdentityVerificationResponseDataLastErrorToJSON,
} from './GetAccountIdentityVerificationResponseDataLastError.ts';

export interface GetAccountIdentityVerificationResponseData {
  status: GetAccountIdentityVerificationResponseDataStatusEnum;
  verified: boolean;
  verifiedAt?: string | null;
  /**
   * The name on the verified ID, when the check reported one.
   */
  verifiedName?: string | null;
  /**
   * The age-restricted checkout gate passes: the date of birth on the verified ID says 18+.
   */
  ageVerified: boolean;
  /**
   * Plain-language next step; null once verified.
   */
  message?: string | null;
  lastError?: GetAccountIdentityVerificationResponseDataLastError | null;
  /**
   * Failed tries of the open check so far (0 when none).
   */
  attempts: number;
}

export enum GetAccountIdentityVerificationResponseDataStatusEnum {
  Verified = 'verified',
  Processing = 'processing',
  Unverified = 'unverified',
  RequiresInput = 'requires_input',
  Canceled = 'canceled'
}

export function GetAccountIdentityVerificationResponseDataFromJSON(json: any): GetAccountIdentityVerificationResponseData {
  return GetAccountIdentityVerificationResponseDataFromJSONTyped(json, false);
}

export function GetAccountIdentityVerificationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountIdentityVerificationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'verified': json['verified'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : json['verifiedAt'],
    'verifiedName': !exists(json, 'verifiedName') ? undefined : json['verifiedName'],
    'ageVerified': json['ageVerified'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'lastError': !exists(json, 'lastError') ? undefined : GetAccountIdentityVerificationResponseDataLastErrorFromJSON(json['lastError']),
    'attempts': json['attempts'],
  };
}

export function GetAccountIdentityVerificationResponseDataToJSON(value?: GetAccountIdentityVerificationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'verified': value.verified,
    'verifiedAt': value.verifiedAt,
    'verifiedName': value.verifiedName,
    'ageVerified': value.ageVerified,
    'message': value.message,
    'lastError': GetAccountIdentityVerificationResponseDataLastErrorToJSON(value.lastError),
    'attempts': value.attempts,
  };
}

