import { exists, mapValues } from '../../runtime.ts';
import {
  GetStockxCatalogVariantMarketDataResponseData,
  GetStockxCatalogVariantMarketDataResponseDataFromJSON,
  GetStockxCatalogVariantMarketDataResponseDataFromJSONTyped,
  GetStockxCatalogVariantMarketDataResponseDataToJSON,
} from './GetStockxCatalogVariantMarketDataResponseData.ts';

export interface GetStockxCatalogVariantMarketDataResponse {
  data: GetStockxCatalogVariantMarketDataResponseData;
}

export function GetStockxCatalogVariantMarketDataResponseFromJSON(json: any): GetStockxCatalogVariantMarketDataResponse {
  return GetStockxCatalogVariantMarketDataResponseFromJSONTyped(json, false);
}

export function GetStockxCatalogVariantMarketDataResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogVariantMarketDataResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStockxCatalogVariantMarketDataResponseDataFromJSON(json['data']),
  };
}

export function GetStockxCatalogVariantMarketDataResponseToJSON(value?: GetStockxCatalogVariantMarketDataResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStockxCatalogVariantMarketDataResponseDataToJSON(value.data),
  };
}

