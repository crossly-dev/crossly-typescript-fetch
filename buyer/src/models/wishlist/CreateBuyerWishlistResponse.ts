import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWishlistResponseData,
  CreateBuyerWishlistResponseDataFromJSON,
  CreateBuyerWishlistResponseDataFromJSONTyped,
  CreateBuyerWishlistResponseDataToJSON,
} from './CreateBuyerWishlistResponseData.ts';

export interface CreateBuyerWishlistResponse {
  data: CreateBuyerWishlistResponseData;
}

export function CreateBuyerWishlistResponseFromJSON(json: any): CreateBuyerWishlistResponse {
  return CreateBuyerWishlistResponseFromJSONTyped(json, false);
}

export function CreateBuyerWishlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWishlistResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWishlistResponseToJSON(value?: CreateBuyerWishlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWishlistResponseDataToJSON(value.data),
  };
}

