import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistShareRequest {
  /**
   * Replace the share link; the old one stops working.
   */
  resetLink?: boolean;
}

export function CreateBuyerWishlistShareRequestFromJSON(json: any): CreateBuyerWishlistShareRequest {
  return CreateBuyerWishlistShareRequestFromJSONTyped(json, false);
}

export function CreateBuyerWishlistShareRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistShareRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'resetLink': !exists(json, 'resetLink') ? undefined : json['resetLink'],
  };
}

export function CreateBuyerWishlistShareRequestToJSON(value?: CreateBuyerWishlistShareRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'resetLink': value.resetLink,
  };
}

