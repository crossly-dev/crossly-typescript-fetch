import { exists, mapValues } from '../../runtime.ts';
/**
 * requires_input only: the last try failed and the person can try again on the same link. Null otherwise.
 */
export interface GetAccountIdentityVerificationResponseDataLastError {
  code: string;
  /**
   * The service's reason in words (e.g. "The document was unreadable"), when it gave one.
   */
  reason?: string | null;
}

export function GetAccountIdentityVerificationResponseDataLastErrorFromJSON(json: any): GetAccountIdentityVerificationResponseDataLastError {
  return GetAccountIdentityVerificationResponseDataLastErrorFromJSONTyped(json, false);
}

export function GetAccountIdentityVerificationResponseDataLastErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountIdentityVerificationResponseDataLastError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetAccountIdentityVerificationResponseDataLastErrorToJSON(value?: GetAccountIdentityVerificationResponseDataLastError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'reason': value.reason,
  };
}

