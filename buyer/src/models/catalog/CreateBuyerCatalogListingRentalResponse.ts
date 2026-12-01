import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalResponseData,
  CreateBuyerCatalogListingRentalResponseDataFromJSON,
  CreateBuyerCatalogListingRentalResponseDataFromJSONTyped,
  CreateBuyerCatalogListingRentalResponseDataToJSON,
} from './CreateBuyerCatalogListingRentalResponseData.ts';

export interface CreateBuyerCatalogListingRentalResponse {
  data: CreateBuyerCatalogListingRentalResponseData;
}

export function CreateBuyerCatalogListingRentalResponseFromJSON(json: any): CreateBuyerCatalogListingRentalResponse {
  return CreateBuyerCatalogListingRentalResponseFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCatalogListingRentalResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCatalogListingRentalResponseToJSON(value?: CreateBuyerCatalogListingRentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCatalogListingRentalResponseDataToJSON(value.data),
  };
}

