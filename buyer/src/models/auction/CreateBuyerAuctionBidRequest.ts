import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAuctionBidRequest {
  /**
   * Your bid now, in cents.
   */
  amountCents: number;
  /**
   * Proxy ceiling, in cents.
   */
  maxBidCents?: number;
  /**
   * A saved card to charge if you win. Never card data.
   */
  paymentMethodId?: string;
}

export function CreateBuyerAuctionBidRequestFromJSON(json: any): CreateBuyerAuctionBidRequest {
  return CreateBuyerAuctionBidRequestFromJSONTyped(json, false);
}

export function CreateBuyerAuctionBidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionBidRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'maxBidCents': !exists(json, 'maxBidCents') ? undefined : json['maxBidCents'],
    'paymentMethodId': !exists(json, 'paymentMethodId') ? undefined : json['paymentMethodId'],
  };
}

export function CreateBuyerAuctionBidRequestToJSON(value?: CreateBuyerAuctionBidRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'maxBidCents': value.maxBidCents,
    'paymentMethodId': value.paymentMethodId,
  };
}

