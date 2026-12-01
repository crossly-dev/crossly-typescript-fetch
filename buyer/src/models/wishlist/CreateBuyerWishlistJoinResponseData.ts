import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistJoinResponseData {
  wishlistId: string;
}

export function CreateBuyerWishlistJoinResponseDataFromJSON(json: any): CreateBuyerWishlistJoinResponseData {
  return CreateBuyerWishlistJoinResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWishlistJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistJoinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wishlistId': json['wishlistId'],
  };
}

export function CreateBuyerWishlistJoinResponseDataToJSON(value?: CreateBuyerWishlistJoinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wishlistId': value.wishlistId,
  };
}

