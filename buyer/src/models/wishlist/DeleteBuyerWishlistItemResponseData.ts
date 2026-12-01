import { exists, mapValues } from '../../runtime.ts';
export interface DeleteBuyerWishlistItemResponseData {
  ok: boolean;
  removed: number;
}

export function DeleteBuyerWishlistItemResponseDataFromJSON(json: any): DeleteBuyerWishlistItemResponseData {
  return DeleteBuyerWishlistItemResponseDataFromJSONTyped(json, false);
}

export function DeleteBuyerWishlistItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWishlistItemResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'removed': json['removed'],
  };
}

export function DeleteBuyerWishlistItemResponseDataToJSON(value?: DeleteBuyerWishlistItemResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'removed': value.removed,
  };
}

