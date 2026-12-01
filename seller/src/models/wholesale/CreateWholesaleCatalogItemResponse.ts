import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleCatalogItemResponseData,
  CreateWholesaleCatalogItemResponseDataFromJSON,
  CreateWholesaleCatalogItemResponseDataFromJSONTyped,
  CreateWholesaleCatalogItemResponseDataToJSON,
} from './CreateWholesaleCatalogItemResponseData.ts';

export interface CreateWholesaleCatalogItemResponse {
  data: CreateWholesaleCatalogItemResponseData;
}

export function CreateWholesaleCatalogItemResponseFromJSON(json: any): CreateWholesaleCatalogItemResponse {
  return CreateWholesaleCatalogItemResponseFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleCatalogItemResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleCatalogItemResponseToJSON(value?: CreateWholesaleCatalogItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleCatalogItemResponseDataToJSON(value.data),
  };
}

