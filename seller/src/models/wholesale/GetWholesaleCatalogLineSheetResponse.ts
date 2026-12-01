import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleCatalogLineSheetResponseData,
  GetWholesaleCatalogLineSheetResponseDataFromJSON,
  GetWholesaleCatalogLineSheetResponseDataFromJSONTyped,
  GetWholesaleCatalogLineSheetResponseDataToJSON,
} from './GetWholesaleCatalogLineSheetResponseData.ts';

export interface GetWholesaleCatalogLineSheetResponse {
  data: GetWholesaleCatalogLineSheetResponseData;
}

export function GetWholesaleCatalogLineSheetResponseFromJSON(json: any): GetWholesaleCatalogLineSheetResponse {
  return GetWholesaleCatalogLineSheetResponseFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleCatalogLineSheetResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleCatalogLineSheetResponseToJSON(value?: GetWholesaleCatalogLineSheetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleCatalogLineSheetResponseDataToJSON(value.data),
  };
}

