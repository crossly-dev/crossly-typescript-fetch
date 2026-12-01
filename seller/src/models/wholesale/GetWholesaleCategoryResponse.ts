import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleCategoryResponseData,
  GetWholesaleCategoryResponseDataFromJSON,
  GetWholesaleCategoryResponseDataFromJSONTyped,
  GetWholesaleCategoryResponseDataToJSON,
} from './GetWholesaleCategoryResponseData.ts';

export interface GetWholesaleCategoryResponse {
  data: GetWholesaleCategoryResponseData;
}

export function GetWholesaleCategoryResponseFromJSON(json: any): GetWholesaleCategoryResponse {
  return GetWholesaleCategoryResponseFromJSONTyped(json, false);
}

export function GetWholesaleCategoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCategoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWholesaleCategoryResponseDataFromJSON(json['data']),
  };
}

export function GetWholesaleCategoryResponseToJSON(value?: GetWholesaleCategoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWholesaleCategoryResponseDataToJSON(value.data),
  };
}

