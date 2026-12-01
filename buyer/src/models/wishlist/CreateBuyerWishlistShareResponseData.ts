import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistShareResponseData {
  id: string;
  isPublic: boolean;
  shareToken: string;
  shareUrl?: string | null;
}

export function CreateBuyerWishlistShareResponseDataFromJSON(json: any): CreateBuyerWishlistShareResponseData {
  return CreateBuyerWishlistShareResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWishlistShareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistShareResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'isPublic': json['isPublic'],
    'shareToken': json['shareToken'],
    'shareUrl': !exists(json, 'shareUrl') ? undefined : json['shareUrl'],
  };
}

export function CreateBuyerWishlistShareResponseDataToJSON(value?: CreateBuyerWishlistShareResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'isPublic': value.isPublic,
    'shareToken': value.shareToken,
    'shareUrl': value.shareUrl,
  };
}

