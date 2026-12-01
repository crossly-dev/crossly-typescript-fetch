import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletPaymentResolveResponseData {
  resolved: boolean;
}

export function CreateCbxWalletPaymentResolveResponseDataFromJSON(json: any): CreateCbxWalletPaymentResolveResponseData {
  return CreateCbxWalletPaymentResolveResponseDataFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentResolveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentResolveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'resolved': json['resolved'],
  };
}

export function CreateCbxWalletPaymentResolveResponseDataToJSON(value?: CreateCbxWalletPaymentResolveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'resolved': value.resolved,
  };
}

