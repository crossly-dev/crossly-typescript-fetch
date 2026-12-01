import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3StoreWalletNftResponseDataProperty {
  walletId: string;
  family: GetWeb3StoreWalletNftResponseDataPropertyFamilyEnum;
  address: string;
  label?: string | null;
}

export enum GetWeb3StoreWalletNftResponseDataPropertyFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function GetWeb3StoreWalletNftResponseDataPropertyFromJSON(json: any): GetWeb3StoreWalletNftResponseDataProperty {
  return GetWeb3StoreWalletNftResponseDataPropertyFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseDataPropertyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseDataProperty {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'family': json['family'],
    'address': json['address'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function GetWeb3StoreWalletNftResponseDataPropertyToJSON(value?: GetWeb3StoreWalletNftResponseDataProperty | null): any {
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
  };
}

