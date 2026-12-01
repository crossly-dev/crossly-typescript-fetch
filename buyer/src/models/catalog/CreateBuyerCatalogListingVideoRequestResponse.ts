import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingVideoRequestResponseData,
  CreateBuyerCatalogListingVideoRequestResponseDataFromJSON,
  CreateBuyerCatalogListingVideoRequestResponseDataFromJSONTyped,
  CreateBuyerCatalogListingVideoRequestResponseDataToJSON,
} from './CreateBuyerCatalogListingVideoRequestResponseData.ts';

export interface CreateBuyerCatalogListingVideoRequestResponse {
  data: CreateBuyerCatalogListingVideoRequestResponseData;
}

export function CreateBuyerCatalogListingVideoRequestResponseFromJSON(json: any): CreateBuyerCatalogListingVideoRequestResponse {
  return CreateBuyerCatalogListingVideoRequestResponseFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingVideoRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingVideoRequestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCatalogListingVideoRequestResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCatalogListingVideoRequestResponseToJSON(value?: CreateBuyerCatalogListingVideoRequestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCatalogListingVideoRequestResponseDataToJSON(value.data),
  };
}

