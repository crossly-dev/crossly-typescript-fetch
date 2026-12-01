import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleCatalogShareResponseData,
  GetWholesaleCatalogShareResponseDataFromJSON,
  GetWholesaleCatalogShareResponseDataFromJSONTyped,
  GetWholesaleCatalogShareResponseDataToJSON,
} from './GetWholesaleCatalogShareResponseData.ts';

export interface GetWholesaleCatalogShareResponse {
  data: GetWholesaleCatalogShareResponseData;
}

export function GetWholesaleCatalogShareResponseFromJSON(json: any): GetWholesaleCatalogShareResponse {
  return GetWholesaleCatalogShareResponseFromJSONTyped(json, false);
}

export function GetWholesaleCatalogShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleCatalogShareResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleCatalogShareResponseToJSON(value?: GetWholesaleCatalogShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleCatalogShareResponseDataToJSON(value.data),
  };
}

