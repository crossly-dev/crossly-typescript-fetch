import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWeb3StoreWalletRequest {
  autoImport: boolean;
}

export function UpdateWeb3StoreWalletRequestFromJSON(json: any): UpdateWeb3StoreWalletRequest {
  return UpdateWeb3StoreWalletRequestFromJSONTyped(json, false);
}

export function UpdateWeb3StoreWalletRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3StoreWalletRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoImport': json['autoImport'],
  };
}

export function UpdateWeb3StoreWalletRequestToJSON(value?: UpdateWeb3StoreWalletRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoImport': value.autoImport,
  };
}

