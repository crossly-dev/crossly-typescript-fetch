import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWishlistShareResponseData,
  CreateBuyerWishlistShareResponseDataFromJSON,
  CreateBuyerWishlistShareResponseDataFromJSONTyped,
  CreateBuyerWishlistShareResponseDataToJSON,
} from './CreateBuyerWishlistShareResponseData.ts';

export interface CreateBuyerWishlistShareResponse {
  data: CreateBuyerWishlistShareResponseData;
}

export function CreateBuyerWishlistShareResponseFromJSON(json: any): CreateBuyerWishlistShareResponse {
  return CreateBuyerWishlistShareResponseFromJSONTyped(json, false);
}

export function CreateBuyerWishlistShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWishlistShareResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWishlistShareResponseToJSON(value?: CreateBuyerWishlistShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWishlistShareResponseDataToJSON(value.data),
  };
}

