import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3StoreWalletNftResponseDataWallets {
  walletId: string;
  family: GetWeb3StoreWalletNftResponseDataWalletsFamilyEnum;
  address: string;
  label?: string | null;
  isDefault: boolean;
}

export enum GetWeb3StoreWalletNftResponseDataWalletsFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function GetWeb3StoreWalletNftResponseDataWalletsFromJSON(json: any): GetWeb3StoreWalletNftResponseDataWallets {
  return GetWeb3StoreWalletNftResponseDataWalletsFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseDataWalletsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseDataWallets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'family': json['family'],
    'address': json['address'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'isDefault': json['isDefault'],
  };
}

export function GetWeb3StoreWalletNftResponseDataWalletsToJSON(value?: GetWeb3StoreWalletNftResponseDataWallets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'family': value.family,
    'address': value.address,
    'label': value.label,
    'isDefault': value.isDefault,
  };
}

