import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerWishlistRequest {
  /**
   * New name.
   */
  name?: string;
  /**
   * true lets the share link open the list.
   */
  isPublic?: boolean;
}

export function UpdateBuyerWishlistRequestFromJSON(json: any): UpdateBuyerWishlistRequest {
  return UpdateBuyerWishlistRequestFromJSONTyped(json, false);
}

export function UpdateBuyerWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'isPublic': !exists(json, 'isPublic') ? undefined : json['isPublic'],
  };
}

export function UpdateBuyerWishlistRequestToJSON(value?: UpdateBuyerWishlistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'isPublic': value.isPublic,
  };
}

