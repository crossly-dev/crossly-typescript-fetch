import { exists, mapValues } from '../../runtime.ts';
export interface GetStockxCatalogVariantMarketDataResponseData {
  currencyCode: string;
  lowestAsk?: number | null;
  highestBid?: number | null;
  sellFaster?: number | null;
  earnMore?: number | null;
}

export function GetStockxCatalogVariantMarketDataResponseDataFromJSON(json: any): GetStockxCatalogVariantMarketDataResponseData {
  return GetStockxCatalogVariantMarketDataResponseDataFromJSONTyped(json, false);
}

export function GetStockxCatalogVariantMarketDataResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogVariantMarketDataResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'currencyCode': json['currencyCode'],
    'lowestAsk': !exists(json, 'lowestAsk') ? undefined : json['lowestAsk'],
    'highestBid': !exists(json, 'highestBid') ? undefined : json['highestBid'],
    'sellFaster': !exists(json, 'sellFaster') ? undefined : json['sellFaster'],
    'earnMore': !exists(json, 'earnMore') ? undefined : json['earnMore'],
  };
}

export function GetStockxCatalogVariantMarketDataResponseDataToJSON(value?: GetStockxCatalogVariantMarketDataResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'currencyCode': value.currencyCode,
    'lowestAsk': value.lowestAsk,
    'highestBid': value.highestBid,
    'sellFaster': value.sellFaster,
    'earnMore': value.earnMore,
  };
}

