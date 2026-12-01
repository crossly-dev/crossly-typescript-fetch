import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountCodeShareResponseData,
  GetDiscountCodeShareResponseDataFromJSON,
  GetDiscountCodeShareResponseDataFromJSONTyped,
  GetDiscountCodeShareResponseDataToJSON,
} from './GetDiscountCodeShareResponseData.ts';

export interface GetDiscountCodeShareResponse {
  data: GetDiscountCodeShareResponseData;
}

export function GetDiscountCodeShareResponseFromJSON(json: any): GetDiscountCodeShareResponse {
  return GetDiscountCodeShareResponseFromJSONTyped(json, false);
}

export function GetDiscountCodeShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDiscountCodeShareResponseDataFromJSON(json['data']),
  };
}

export function GetDiscountCodeShareResponseToJSON(value?: GetDiscountCodeShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDiscountCodeShareResponseDataToJSON(value.data),
  };
}

