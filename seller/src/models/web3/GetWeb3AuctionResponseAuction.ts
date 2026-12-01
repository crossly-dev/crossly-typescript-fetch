import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AuctionsItemTopBid,
  ListWeb3AuctionsItemTopBidFromJSON,
  ListWeb3AuctionsItemTopBidFromJSONTyped,
  ListWeb3AuctionsItemTopBidToJSON,
} from './ListWeb3AuctionsItemTopBid.ts';

export interface GetWeb3AuctionResponseAuction {
  id: string;
  chain: string;
  contract: string;
  tokenId: string;
  seller: string;
  name?: string | null;
  imageUrl?: string | null;
  reserveWei: string;
  startsAt: string;
  endsAt: string;
  status: GetWeb3AuctionResponseAuctionStatusEnum;
  topBid?: ListWeb3AuctionsItemTopBid | null;
  bids: number;
  /**
   * The least the next bid can be.
   */
  minNextBidWei: string;
}

export enum GetWeb3AuctionResponseAuctionStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Ended = 'ended',
  Settled = 'settled'
}

export function GetWeb3AuctionResponseAuctionFromJSON(json: any): GetWeb3AuctionResponseAuction {
  return GetWeb3AuctionResponseAuctionFromJSONTyped(json, false);
}

export function GetWeb3AuctionResponseAuctionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3AuctionResponseAuction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'seller': json['seller'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'reserveWei': json['reserveWei'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
    'topBid': !exists(json, 'topBid') ? undefined : ListWeb3AuctionsItemTopBidFromJSON(json['topBid']),
    'bids': json['bids'],
    'minNextBidWei': json['minNextBidWei'],
  };
}

export function GetWeb3AuctionResponseAuctionToJSON(value?: GetWeb3AuctionResponseAuction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'seller': value.seller,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'reserveWei': value.reserveWei,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'status': value.status,
    'topBid': ListWeb3AuctionsItemTopBidToJSON(value.topBid),
    'bids': value.bids,
    'minNextBidWei': value.minNextBidWei,
  };
}

