import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerWishlistResponseData,
  UpdateBuyerWishlistResponseDataFromJSON,
  UpdateBuyerWishlistResponseDataFromJSONTyped,
  UpdateBuyerWishlistResponseDataToJSON,
} from './UpdateBuyerWishlistResponseData.ts';

export interface UpdateBuyerWishlistResponse {
  data: UpdateBuyerWishlistResponseData;
}

export function UpdateBuyerWishlistResponseFromJSON(json: any): UpdateBuyerWishlistResponse {
  return UpdateBuyerWishlistResponseFromJSONTyped(json, false);
}

export function UpdateBuyerWishlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerWishlistResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerWishlistResponseToJSON(value?: UpdateBuyerWishlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerWishlistResponseDataToJSON(value.data),
  };
}

