import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingPriceResponseData,
  GetBuyerCatalogListingPriceResponseDataFromJSON,
  GetBuyerCatalogListingPriceResponseDataFromJSONTyped,
  GetBuyerCatalogListingPriceResponseDataToJSON,
} from './GetBuyerCatalogListingPriceResponseData.ts';

export interface GetBuyerCatalogListingPriceResponse {
  data: GetBuyerCatalogListingPriceResponseData;
}

export function GetBuyerCatalogListingPriceResponseFromJSON(json: any): GetBuyerCatalogListingPriceResponse {
  return GetBuyerCatalogListingPriceResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingPriceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCatalogListingPriceResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCatalogListingPriceResponseToJSON(value?: GetBuyerCatalogListingPriceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCatalogListingPriceResponseDataToJSON(value.data),
  };
}

