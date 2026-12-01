import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAuctionRetractRequest {
  /**
   * typo = entered the wrong amount; listing_changed = the description changed materially; seller_unreachable = you cannot contact the seller.
   */
  reason: CreateBuyerAuctionRetractRequestReasonEnum;
}

export enum CreateBuyerAuctionRetractRequestReasonEnum {
  Typo = 'typo',
  ListingChanged = 'listing_changed',
  SellerUnreachable = 'seller_unreachable'
}

export function CreateBuyerAuctionRetractRequestFromJSON(json: any): CreateBuyerAuctionRetractRequest {
  return CreateBuyerAuctionRetractRequestFromJSONTyped(json, false);
}

export function CreateBuyerAuctionRetractRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionRetractRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
  };
}

export function CreateBuyerAuctionRetractRequestToJSON(value?: CreateBuyerAuctionRetractRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

