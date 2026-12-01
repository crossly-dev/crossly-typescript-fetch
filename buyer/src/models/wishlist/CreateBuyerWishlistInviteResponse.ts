import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWishlistInviteResponseData,
  CreateBuyerWishlistInviteResponseDataFromJSON,
  CreateBuyerWishlistInviteResponseDataFromJSONTyped,
  CreateBuyerWishlistInviteResponseDataToJSON,
} from './CreateBuyerWishlistInviteResponseData.ts';

export interface CreateBuyerWishlistInviteResponse {
  data: CreateBuyerWishlistInviteResponseData;
}

export function CreateBuyerWishlistInviteResponseFromJSON(json: any): CreateBuyerWishlistInviteResponse {
  return CreateBuyerWishlistInviteResponseFromJSONTyped(json, false);
}

export function CreateBuyerWishlistInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWishlistInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWishlistInviteResponseToJSON(value?: CreateBuyerWishlistInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWishlistInviteResponseDataToJSON(value.data),
  };
}

