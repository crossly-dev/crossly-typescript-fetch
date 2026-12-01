import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerAuctionBidsItem {
  /**
   * "You" for your own bids; otherwise anonymised, e.g. "a***e (12)".
   */
  bidder: string;
  amountCents: number;
  placedAt?: string | null;
}

export function ListBuyerAuctionBidsItemFromJSON(json: any): ListBuyerAuctionBidsItem {
  return ListBuyerAuctionBidsItemFromJSONTyped(json, false);
}

export function ListBuyerAuctionBidsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAuctionBidsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bidder': json['bidder'],
    'amountCents': json['amountCents'],
    'placedAt': !exists(json, 'placedAt') ? undefined : json['placedAt'],
  };
}

export function ListBuyerAuctionBidsItemToJSON(value?: ListBuyerAuctionBidsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bidder': value.bidder,
    'amountCents': value.amountCents,
    'placedAt': value.placedAt,
  };
}

