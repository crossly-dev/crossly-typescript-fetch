import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerFollowingSellerSeenRequest {
  /**
   * One seller. Omit to mark every followed seller seen.
   */
  sellerUserId?: string;
}

export function CreateBuyerFollowingSellerSeenRequestFromJSON(json: any): CreateBuyerFollowingSellerSeenRequest {
  return CreateBuyerFollowingSellerSeenRequestFromJSONTyped(json, false);
}

export function CreateBuyerFollowingSellerSeenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
  };
}

export function CreateBuyerFollowingSellerSeenRequestToJSON(value?: CreateBuyerFollowingSellerSeenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
  };
}

