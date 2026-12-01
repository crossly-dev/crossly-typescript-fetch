import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerStoreCreditItem {
  accountId: string;
  storeId: string;
  storeName: string;
  storeSlug: string;
  balanceCents: number;
  currency: string;
  nextExpiryAt?: string | null;
}

export function ListBuyerStoreCreditItemFromJSON(json: any): ListBuyerStoreCreditItem {
  return ListBuyerStoreCreditItemFromJSONTyped(json, false);
}

export function ListBuyerStoreCreditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreCreditItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'storeId': json['storeId'],
    'storeName': json['storeName'],
    'storeSlug': json['storeSlug'],
    'balanceCents': json['balanceCents'],
    'currency': json['currency'],
    'nextExpiryAt': !exists(json, 'nextExpiryAt') ? undefined : json['nextExpiryAt'],
  };
}

export function ListBuyerStoreCreditItemToJSON(value?: ListBuyerStoreCreditItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'storeId': value.storeId,
    'storeName': value.storeName,
    'storeSlug': value.storeSlug,
    'balanceCents': value.balanceCents,
    'currency': value.currency,
    'nextExpiryAt': value.nextExpiryAt,
  };
}

