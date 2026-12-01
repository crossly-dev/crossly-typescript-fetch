import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteBuyerWishlistItemResponseData,
  DeleteBuyerWishlistItemResponseDataFromJSON,
  DeleteBuyerWishlistItemResponseDataFromJSONTyped,
  DeleteBuyerWishlistItemResponseDataToJSON,
} from './DeleteBuyerWishlistItemResponseData.ts';

export interface DeleteBuyerWishlistItemResponse {
  data: DeleteBuyerWishlistItemResponseData;
}

export function DeleteBuyerWishlistItemResponseFromJSON(json: any): DeleteBuyerWishlistItemResponse {
  return DeleteBuyerWishlistItemResponseFromJSONTyped(json, false);
}

export function DeleteBuyerWishlistItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWishlistItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteBuyerWishlistItemResponseDataFromJSON(json['data']),
  };
}

export function DeleteBuyerWishlistItemResponseToJSON(value?: DeleteBuyerWishlistItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteBuyerWishlistItemResponseDataToJSON(value.data),
  };
}

