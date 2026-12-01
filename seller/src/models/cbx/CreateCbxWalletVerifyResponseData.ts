import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletVerifyResponseData {
  verified: boolean;
}

export function CreateCbxWalletVerifyResponseDataFromJSON(json: any): CreateCbxWalletVerifyResponseData {
  return CreateCbxWalletVerifyResponseDataFromJSONTyped(json, false);
}

export function CreateCbxWalletVerifyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletVerifyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verified': json['verified'],
  };
}

export function CreateCbxWalletVerifyResponseDataToJSON(value?: CreateCbxWalletVerifyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verified': value.verified,
  };
}

