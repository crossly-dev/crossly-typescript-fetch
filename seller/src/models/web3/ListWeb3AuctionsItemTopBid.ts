import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3AuctionsItemTopBid {
  orderHash: string;
  priceWei: string;
  bidder: string;
}

export function ListWeb3AuctionsItemTopBidFromJSON(json: any): ListWeb3AuctionsItemTopBid {
  return ListWeb3AuctionsItemTopBidFromJSONTyped(json, false);
}

export function ListWeb3AuctionsItemTopBidFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AuctionsItemTopBid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'priceWei': json['priceWei'],
    'bidder': json['bidder'],
  };
}

export function ListWeb3AuctionsItemTopBidToJSON(value?: ListWeb3AuctionsItemTopBid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'priceWei': value.priceWei,
    'bidder': value.bidder,
  };
}

