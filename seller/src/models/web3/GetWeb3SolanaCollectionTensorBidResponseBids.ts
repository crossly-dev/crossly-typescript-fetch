import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3SolanaCollectionTensorBidResponseBidsTrait,
  GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSON,
  GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSONTyped,
  GetWeb3SolanaCollectionTensorBidResponseBidsTraitToJSON,
} from './GetWeb3SolanaCollectionTensorBidResponseBidsTrait.ts';

export interface GetWeb3SolanaCollectionTensorBidResponseBids {
  bid: string;
  priceLamports: string;
  quantity: number;
  bidder?: string | null;
  trait?: GetWeb3SolanaCollectionTensorBidResponseBidsTrait | null;
}

export function GetWeb3SolanaCollectionTensorBidResponseBidsFromJSON(json: any): GetWeb3SolanaCollectionTensorBidResponseBids {
  return GetWeb3SolanaCollectionTensorBidResponseBidsFromJSONTyped(json, false);
}

export function GetWeb3SolanaCollectionTensorBidResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3SolanaCollectionTensorBidResponseBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bid': json['bid'],
    'priceLamports': json['priceLamports'],
    'quantity': json['quantity'],
    'bidder': !exists(json, 'bidder') ? undefined : json['bidder'],
    'trait': !exists(json, 'trait') ? undefined : GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSON(json['trait']),
  };
}

export function GetWeb3SolanaCollectionTensorBidResponseBidsToJSON(value?: GetWeb3SolanaCollectionTensorBidResponseBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bid': value.bid,
    'priceLamports': value.priceLamports,
    'quantity': value.quantity,
    'bidder': value.bidder,
    'trait': GetWeb3SolanaCollectionTensorBidResponseBidsTraitToJSON(value.trait),
  };
}

