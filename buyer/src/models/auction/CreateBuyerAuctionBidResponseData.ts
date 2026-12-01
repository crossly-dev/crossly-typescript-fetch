import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAuctionBidResponseData {
  ok: boolean;
  /**
   * false = a standing proxy bid outbid you straight away.
   */
  leading: boolean;
  /**
   * The price now, in cents, after proxy bidding resolved.
   */
  currentBidCents: number;
  /**
   * Possibly extended by anti-sniping.
   */
  endsAt: string;
}

export function CreateBuyerAuctionBidResponseDataFromJSON(json: any): CreateBuyerAuctionBidResponseData {
  return CreateBuyerAuctionBidResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerAuctionBidResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionBidResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'leading': json['leading'],
    'currentBidCents': json['currentBidCents'],
    'endsAt': json['endsAt'],
  };
}

export function CreateBuyerAuctionBidResponseDataToJSON(value?: CreateBuyerAuctionBidResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'leading': value.leading,
    'currentBidCents': value.currentBidCents,
    'endsAt': value.endsAt,
  };
}

