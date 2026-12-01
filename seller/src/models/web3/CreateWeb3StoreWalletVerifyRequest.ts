import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3StoreWalletVerifyRequest {
  walletId: string;
  signature?: string;
}

export function CreateWeb3StoreWalletVerifyRequestFromJSON(json: any): CreateWeb3StoreWalletVerifyRequest {
  return CreateWeb3StoreWalletVerifyRequestFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletVerifyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
  };
}

export function CreateWeb3StoreWalletVerifyRequestToJSON(value?: CreateWeb3StoreWalletVerifyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'signature': value.signature,
  };
}

