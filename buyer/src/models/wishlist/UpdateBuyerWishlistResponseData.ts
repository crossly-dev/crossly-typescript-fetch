import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerWishlistResponseData {
  shareUrl?: string | null;
  id: string;
  name: string;
  isPublic: boolean;
  createdAt: string;
  shareToken?: string | null;
}

export function UpdateBuyerWishlistResponseDataFromJSON(json: any): UpdateBuyerWishlistResponseData {
  return UpdateBuyerWishlistResponseDataFromJSONTyped(json, false);
}

export function UpdateBuyerWishlistResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareUrl': !exists(json, 'shareUrl') ? undefined : json['shareUrl'],
    'id': json['id'],
    'name': json['name'],
    'isPublic': json['isPublic'],
    'createdAt': json['createdAt'],
    'shareToken': !exists(json, 'shareToken') ? undefined : json['shareToken'],
  };
}

export function UpdateBuyerWishlistResponseDataToJSON(value?: UpdateBuyerWishlistResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareUrl': value.shareUrl,
    'id': value.id,
    'name': value.name,
    'isPublic': value.isPublic,
    'createdAt': value.createdAt,
    'shareToken': value.shareToken,
  };
}

