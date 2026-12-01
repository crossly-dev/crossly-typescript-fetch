import { exists, mapValues } from '../../runtime.ts';
import {
  DiscountCodeResponseData,
  DiscountCodeResponseDataFromJSON,
  DiscountCodeResponseDataFromJSONTyped,
  DiscountCodeResponseDataToJSON,
} from './DiscountCodeResponseData.ts';

export interface DiscountCodeResponse {
  data: DiscountCodeResponseData;
}

export function DiscountCodeResponseFromJSON(json: any): DiscountCodeResponse {
  return DiscountCodeResponseFromJSONTyped(json, false);
}

export function DiscountCodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DiscountCodeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DiscountCodeResponseDataFromJSON(json['data']),
  };
}

export function DiscountCodeResponseToJSON(value?: DiscountCodeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DiscountCodeResponseDataToJSON(value.data),
  };
}

