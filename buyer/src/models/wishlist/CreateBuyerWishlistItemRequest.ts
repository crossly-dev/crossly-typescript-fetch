import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistItemRequest {
  listingSlug: string;
}

export function CreateBuyerWishlistItemRequestFromJSON(json: any): CreateBuyerWishlistItemRequest {
  return CreateBuyerWishlistItemRequestFromJSONTyped(json, false);
}

export function CreateBuyerWishlistItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
  };
}

export function CreateBuyerWishlistItemRequestToJSON(value?: CreateBuyerWishlistItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
  };
}

