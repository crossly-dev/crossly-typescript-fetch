import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountHolderResponseData,
  GetDiscountHolderResponseDataFromJSON,
  GetDiscountHolderResponseDataFromJSONTyped,
  GetDiscountHolderResponseDataToJSON,
} from './GetDiscountHolderResponseData.ts';

export interface GetDiscountHolderResponse {
  data: GetDiscountHolderResponseData;
}

export function GetDiscountHolderResponseFromJSON(json: any): GetDiscountHolderResponse {
  return GetDiscountHolderResponseFromJSONTyped(json, false);
}

export function GetDiscountHolderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDiscountHolderResponseDataFromJSON(json['data']),
  };
}

export function GetDiscountHolderResponseToJSON(value?: GetDiscountHolderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDiscountHolderResponseDataToJSON(value.data),
  };
}

