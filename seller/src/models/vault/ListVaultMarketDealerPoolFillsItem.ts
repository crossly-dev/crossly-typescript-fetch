import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDealerPoolFillsItem {
  orderId: string;
  side: string;
  priceCents: number;
  spotAfterCents?: number | null;
  at: string;
}

export function ListVaultMarketDealerPoolFillsItemFromJSON(json: any): ListVaultMarketDealerPoolFillsItem {
  return ListVaultMarketDealerPoolFillsItemFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolFillsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolFillsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'spotAfterCents': !exists(json, 'spotAfterCents') ? undefined : json['spotAfterCents'],
    'at': json['at'],
  };
}

export function ListVaultMarketDealerPoolFillsItemToJSON(value?: ListVaultMarketDealerPoolFillsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'side': value.side,
    'priceCents': value.priceCents,
    'spotAfterCents': value.spotAfterCents,
    'at': value.at,
  };
}

