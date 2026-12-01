import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountIdentityVerificationStartRequest {
  returnPath?: string;
}

export function CreateAccountIdentityVerificationStartRequestFromJSON(json: any): CreateAccountIdentityVerificationStartRequest {
  return CreateAccountIdentityVerificationStartRequestFromJSONTyped(json, false);
}

export function CreateAccountIdentityVerificationStartRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountIdentityVerificationStartRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnPath': !exists(json, 'returnPath') ? undefined : json['returnPath'],
  };
}

export function CreateAccountIdentityVerificationStartRequestToJSON(value?: CreateAccountIdentityVerificationStartRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnPath': value.returnPath,
  };
}

