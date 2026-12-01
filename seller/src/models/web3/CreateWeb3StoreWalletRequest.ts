import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3StoreWalletRequest {
  walletId: string;
}

export function CreateWeb3StoreWalletRequestFromJSON(json: any): CreateWeb3StoreWalletRequest {
  return CreateWeb3StoreWalletRequestFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
  };
}

export function CreateWeb3StoreWalletRequestToJSON(value?: CreateWeb3StoreWalletRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
  };
}

