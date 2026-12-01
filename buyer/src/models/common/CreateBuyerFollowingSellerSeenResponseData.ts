import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerFollowingSellerSeenResponseData {
  ok: boolean;
  updated: number;
}

export function CreateBuyerFollowingSellerSeenResponseDataFromJSON(json: any): CreateBuyerFollowingSellerSeenResponseData {
  return CreateBuyerFollowingSellerSeenResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerFollowingSellerSeenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'updated': json['updated'],
  };
}

export function CreateBuyerFollowingSellerSeenResponseDataToJSON(value?: CreateBuyerFollowingSellerSeenResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'updated': value.updated,
  };
}

