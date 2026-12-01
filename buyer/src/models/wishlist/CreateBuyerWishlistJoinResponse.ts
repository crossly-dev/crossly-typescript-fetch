import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWishlistJoinResponseData,
  CreateBuyerWishlistJoinResponseDataFromJSON,
  CreateBuyerWishlistJoinResponseDataFromJSONTyped,
  CreateBuyerWishlistJoinResponseDataToJSON,
} from './CreateBuyerWishlistJoinResponseData.ts';

export interface CreateBuyerWishlistJoinResponse {
  data: CreateBuyerWishlistJoinResponseData;
}

export function CreateBuyerWishlistJoinResponseFromJSON(json: any): CreateBuyerWishlistJoinResponse {
  return CreateBuyerWishlistJoinResponseFromJSONTyped(json, false);
}

export function CreateBuyerWishlistJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWishlistJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWishlistJoinResponseToJSON(value?: CreateBuyerWishlistJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWishlistJoinResponseDataToJSON(value.data),
  };
}

