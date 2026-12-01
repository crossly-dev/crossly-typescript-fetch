import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCartItemResponseData,
  CreateBuyerCartItemResponseDataFromJSON,
  CreateBuyerCartItemResponseDataFromJSONTyped,
  CreateBuyerCartItemResponseDataToJSON,
} from './CreateBuyerCartItemResponseData.ts';

export interface CreateBuyerCartItemResponse {
  data: CreateBuyerCartItemResponseData;
}

export function CreateBuyerCartItemResponseFromJSON(json: any): CreateBuyerCartItemResponse {
  return CreateBuyerCartItemResponseFromJSONTyped(json, false);
}

export function CreateBuyerCartItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCartItemResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCartItemResponseToJSON(value?: CreateBuyerCartItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCartItemResponseDataToJSON(value.data),
  };
}

