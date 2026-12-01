import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountSaleResponseData,
  CreateDiscountSaleResponseDataFromJSON,
  CreateDiscountSaleResponseDataFromJSONTyped,
  CreateDiscountSaleResponseDataToJSON,
} from './CreateDiscountSaleResponseData.ts';

export interface CreateDiscountSaleResponse {
  data: CreateDiscountSaleResponseData;
}

export function CreateDiscountSaleResponseFromJSON(json: any): CreateDiscountSaleResponse {
  return CreateDiscountSaleResponseFromJSONTyped(json, false);
}

export function CreateDiscountSaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountSaleResponseDataFromJSON(json['data']),
  };
}

export function CreateDiscountSaleResponseToJSON(value?: CreateDiscountSaleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountSaleResponseDataToJSON(value.data),
  };
}

