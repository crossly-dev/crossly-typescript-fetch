import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionInsightResponseStatsLastSale {
  priceWei: string;
  at?: string | null;
  tokenId: string;
}

export function GetWeb3CollectionInsightResponseStatsLastSaleFromJSON(json: any): GetWeb3CollectionInsightResponseStatsLastSale {
  return GetWeb3CollectionInsightResponseStatsLastSaleFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseStatsLastSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseStatsLastSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceWei': json['priceWei'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'tokenId': json['tokenId'],
  };
}

export function GetWeb3CollectionInsightResponseStatsLastSaleToJSON(value?: GetWeb3CollectionInsightResponseStatsLastSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceWei': value.priceWei,
    'at': value.at,
    'tokenId': value.tokenId,
  };
}

