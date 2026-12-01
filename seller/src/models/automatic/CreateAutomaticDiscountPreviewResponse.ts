import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountPreviewResponseData,
  CreateAutomaticDiscountPreviewResponseDataFromJSON,
  CreateAutomaticDiscountPreviewResponseDataFromJSONTyped,
  CreateAutomaticDiscountPreviewResponseDataToJSON,
} from './CreateAutomaticDiscountPreviewResponseData.ts';

export interface CreateAutomaticDiscountPreviewResponse {
  data: CreateAutomaticDiscountPreviewResponseData;
}

export function CreateAutomaticDiscountPreviewResponseFromJSON(json: any): CreateAutomaticDiscountPreviewResponse {
  return CreateAutomaticDiscountPreviewResponseFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAutomaticDiscountPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateAutomaticDiscountPreviewResponseToJSON(value?: CreateAutomaticDiscountPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAutomaticDiscountPreviewResponseDataToJSON(value.data),
  };
}

