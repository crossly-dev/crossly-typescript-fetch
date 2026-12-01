import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3InventoryResponseNftRecentSales {
  marketplace: string;
  priceWei?: string | null;
  occurredAt: Date;
  txHash?: string | null;
}

export function GetWeb3InventoryResponseNftRecentSalesFromJSON(json: any): GetWeb3InventoryResponseNftRecentSales {
  return GetWeb3InventoryResponseNftRecentSalesFromJSONTyped(json, false);
}

export function GetWeb3InventoryResponseNftRecentSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3InventoryResponseNftRecentSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'occurredAt': (new Date(json['occurredAt'])),
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
  };
}

export function GetWeb3InventoryResponseNftRecentSalesToJSON(value?: GetWeb3InventoryResponseNftRecentSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'priceWei': value.priceWei,
    'occurredAt': (value.occurredAt.toISOString()),
    'txHash': value.txHash,
  };
}

