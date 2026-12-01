import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountSaleEndResponseData,
  CreateDiscountSaleEndResponseDataFromJSON,
  CreateDiscountSaleEndResponseDataFromJSONTyped,
  CreateDiscountSaleEndResponseDataToJSON,
} from './CreateDiscountSaleEndResponseData.ts';

export interface CreateDiscountSaleEndResponse {
  data: CreateDiscountSaleEndResponseData;
}

export function CreateDiscountSaleEndResponseFromJSON(json: any): CreateDiscountSaleEndResponse {
  return CreateDiscountSaleEndResponseFromJSONTyped(json, false);
}

export function CreateDiscountSaleEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleEndResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountSaleEndResponseDataFromJSON(json['data']),
  };
}

export function CreateDiscountSaleEndResponseToJSON(value?: CreateDiscountSaleEndResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountSaleEndResponseDataToJSON(value.data),
  };
}

