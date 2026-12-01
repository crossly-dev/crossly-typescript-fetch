import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3InventoryResponseNftListings {
  marketplace: string;
  marketplaceName: string;
  orderHash: string;
  priceWei: string;
  endPriceWei?: string | null;
  endTime: Date;
  externalUrl?: string | null;
}

export function GetWeb3InventoryResponseNftListingsFromJSON(json: any): GetWeb3InventoryResponseNftListings {
  return GetWeb3InventoryResponseNftListingsFromJSONTyped(json, false);
}

export function GetWeb3InventoryResponseNftListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3InventoryResponseNftListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'marketplaceName': json['marketplaceName'],
    'orderHash': json['orderHash'],
    'priceWei': json['priceWei'],
    'endPriceWei': !exists(json, 'endPriceWei') ? undefined : json['endPriceWei'],
    'endTime': (new Date(json['endTime'])),
    'externalUrl': !exists(json, 'externalUrl') ? undefined : json['externalUrl'],
  };
}

export function GetWeb3InventoryResponseNftListingsToJSON(value?: GetWeb3InventoryResponseNftListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'marketplaceName': value.marketplaceName,
    'orderHash': value.orderHash,
    'priceWei': value.priceWei,
    'endPriceWei': value.endPriceWei,
    'endTime': (value.endTime.toISOString()),
    'externalUrl': value.externalUrl,
  };
}

