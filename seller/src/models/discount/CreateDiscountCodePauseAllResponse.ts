import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodePauseAllResponseData,
  CreateDiscountCodePauseAllResponseDataFromJSON,
  CreateDiscountCodePauseAllResponseDataFromJSONTyped,
  CreateDiscountCodePauseAllResponseDataToJSON,
} from './CreateDiscountCodePauseAllResponseData.ts';

export interface CreateDiscountCodePauseAllResponse {
  data: CreateDiscountCodePauseAllResponseData;
}

export function CreateDiscountCodePauseAllResponseFromJSON(json: any): CreateDiscountCodePauseAllResponse {
  return CreateDiscountCodePauseAllResponseFromJSONTyped(json, false);
}

export function CreateDiscountCodePauseAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDiscountCodePauseAllResponseDataFromJSON(json['data']),
  };
}

export function CreateDiscountCodePauseAllResponseToJSON(value?: CreateDiscountCodePauseAllResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDiscountCodePauseAllResponseDataToJSON(value.data),
  };
}

