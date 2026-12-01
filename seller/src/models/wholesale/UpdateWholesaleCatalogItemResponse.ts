import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWholesaleCatalogItemResponseData,
  UpdateWholesaleCatalogItemResponseDataFromJSON,
  UpdateWholesaleCatalogItemResponseDataFromJSONTyped,
  UpdateWholesaleCatalogItemResponseDataToJSON,
} from './UpdateWholesaleCatalogItemResponseData.ts';

export interface UpdateWholesaleCatalogItemResponse {
  data: UpdateWholesaleCatalogItemResponseData;
}

export function UpdateWholesaleCatalogItemResponseFromJSON(json: any): UpdateWholesaleCatalogItemResponse {
  return UpdateWholesaleCatalogItemResponseFromJSONTyped(json, false);
}

export function UpdateWholesaleCatalogItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWholesaleCatalogItemResponseDataFromJSON(json['data']),
  };
}

export function UpdateWholesaleCatalogItemResponseToJSON(value?: UpdateWholesaleCatalogItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWholesaleCatalogItemResponseDataToJSON(value.data),
  };
}

