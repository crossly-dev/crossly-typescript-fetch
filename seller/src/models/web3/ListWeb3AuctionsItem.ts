import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3AuctionsItemTopBid,
  ListWeb3AuctionsItemTopBidFromJSON,
  ListWeb3AuctionsItemTopBidFromJSONTyped,
  ListWeb3AuctionsItemTopBidToJSON,
} from './ListWeb3AuctionsItemTopBid.ts';

export interface ListWeb3AuctionsItem {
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
  status: ListWeb3AuctionsItemStatusEnum;
  topBid?: ListWeb3AuctionsItemTopBid | null;
  bids: number;
  /**
   * The least the next bid can be.
   */
  minNextBidWei: string;
}

export enum ListWeb3AuctionsItemStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Ended = 'ended',
  Settled = 'settled'
}

export function ListWeb3AuctionsItemFromJSON(json: any): ListWeb3AuctionsItem {
  return ListWeb3AuctionsItemFromJSONTyped(json, false);
}

export function ListWeb3AuctionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AuctionsItem {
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

export function ListWeb3AuctionsItemToJSON(value?: ListWeb3AuctionsItem | null): any {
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

