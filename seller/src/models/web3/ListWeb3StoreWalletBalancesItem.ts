import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletBalancesItemNative,
  ListWeb3StoreWalletBalancesItemNativeFromJSON,
  ListWeb3StoreWalletBalancesItemNativeFromJSONTyped,
  ListWeb3StoreWalletBalancesItemNativeToJSON,
} from './ListWeb3StoreWalletBalancesItemNative.ts';

export interface ListWeb3StoreWalletBalancesItem {
  walletId: string;
  _native: Array<ListWeb3StoreWalletBalancesItemNative>;
}

export function ListWeb3StoreWalletBalancesItemFromJSON(json: any): ListWeb3StoreWalletBalancesItem {
  return ListWeb3StoreWalletBalancesItemFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletBalancesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletBalancesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    '_native': ((json['native'] as Array<any>).map(ListWeb3StoreWalletBalancesItemNativeFromJSON)),
  };
}

export function ListWeb3StoreWalletBalancesItemToJSON(value?: ListWeb3StoreWalletBalancesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'native': ((value._native as Array<any>).map(ListWeb3StoreWalletBalancesItemNativeToJSON)),
  };
}

