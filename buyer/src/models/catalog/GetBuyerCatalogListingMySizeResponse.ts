import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingMySizeResponseData,
  GetBuyerCatalogListingMySizeResponseDataFromJSON,
  GetBuyerCatalogListingMySizeResponseDataFromJSONTyped,
  GetBuyerCatalogListingMySizeResponseDataToJSON,
} from './GetBuyerCatalogListingMySizeResponseData.ts';

export interface GetBuyerCatalogListingMySizeResponse {
  data?: GetBuyerCatalogListingMySizeResponseData | null;
}

export function GetBuyerCatalogListingMySizeResponseFromJSON(json: any): GetBuyerCatalogListingMySizeResponse {
  return GetBuyerCatalogListingMySizeResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingMySizeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingMySizeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerCatalogListingMySizeResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCatalogListingMySizeResponseToJSON(value?: GetBuyerCatalogListingMySizeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCatalogListingMySizeResponseDataToJSON(value.data),
  };
}

