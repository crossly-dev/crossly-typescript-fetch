import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3StoreWalletNftResponseDataReceiptsToken {
  id: string;
  status: string;
  statusText: string;
  frozen: boolean;
  wallet: string;
  mint: string;
  explorerUrl: string;
}

export function GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSON(json: any): GetWeb3StoreWalletNftResponseDataReceiptsToken {
  return GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseDataReceiptsTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseDataReceiptsToken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'statusText': json['statusText'],
    'frozen': json['frozen'],
    'wallet': json['wallet'],
    'mint': json['mint'],
    'explorerUrl': json['explorerUrl'],
  };
}

export function GetWeb3StoreWalletNftResponseDataReceiptsTokenToJSON(value?: GetWeb3StoreWalletNftResponseDataReceiptsToken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'statusText': value.statusText,
    'frozen': value.frozen,
    'wallet': value.wallet,
    'mint': value.mint,
    'explorerUrl': value.explorerUrl,
  };
}

