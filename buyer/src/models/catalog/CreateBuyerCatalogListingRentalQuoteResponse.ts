import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseData,
  CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseData.ts';

export interface CreateBuyerCatalogListingRentalQuoteResponse {
  data: CreateBuyerCatalogListingRentalQuoteResponseData;
}

export function CreateBuyerCatalogListingRentalQuoteResponseFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponse {
  return CreateBuyerCatalogListingRentalQuoteResponseFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCatalogListingRentalQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCatalogListingRentalQuoteResponseToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCatalogListingRentalQuoteResponseDataToJSON(value.data),
  };
}

