import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodeGenerateResponseData,
  CreateDiscountCodeGenerateResponseDataFromJSON,
  CreateDiscountCodeGenerateResponseDataFromJSONTyped,
  CreateDiscountCodeGenerateResponseDataToJSON,
} from './CreateDiscountCodeGenerateResponseData.ts';

export interface CreateDiscountCodeGenerateResponse {
  data: CreateDiscountCodeGenerateResponseData;
}

export function CreateDiscountCodeGenerateResponseFromJSON(json: any): CreateDiscountCodeGenerateResponse {
  return CreateDiscountCodeGenerateResponseFromJSONTyped(json, false);
}

export function CreateDiscountCodeGenerateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountCodeGenerateResponseDataFromJSON(json['data']),
  };
}

export function CreateDiscountCodeGenerateResponseToJSON(value?: CreateDiscountCodeGenerateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountCodeGenerateResponseDataToJSON(value.data),
  };
}

