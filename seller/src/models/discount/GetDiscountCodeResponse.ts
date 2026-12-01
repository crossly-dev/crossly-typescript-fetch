import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountCodesItem,
  ListDiscountCodesItemFromJSON,
  ListDiscountCodesItemFromJSONTyped,
  ListDiscountCodesItemToJSON,
} from './ListDiscountCodesItem.ts';

export interface GetDiscountCodeResponse {
  data: ListDiscountCodesItem;
}

export function GetDiscountCodeResponseFromJSON(json: any): GetDiscountCodeResponse {
  return GetDiscountCodeResponseFromJSONTyped(json, false);
}

export function GetDiscountCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDiscountCodesItemFromJSON(json['data']),
  };
}

export function GetDiscountCodeResponseToJSON(value?: GetDiscountCodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDiscountCodesItemToJSON(value.data),
  };
}

