import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistInviteResponseData {
  token: string;
  url: string;
  expiresAt: string;
}

export function CreateBuyerWishlistInviteResponseDataFromJSON(json: any): CreateBuyerWishlistInviteResponseData {
  return CreateBuyerWishlistInviteResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWishlistInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'url': json['url'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateBuyerWishlistInviteResponseDataToJSON(value?: CreateBuyerWishlistInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'url': value.url,
    'expiresAt': value.expiresAt,
  };
}

