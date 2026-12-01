import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3SolanaCollectionTensorBidResponseBids,
  GetWeb3SolanaCollectionTensorBidResponseBidsFromJSON,
  GetWeb3SolanaCollectionTensorBidResponseBidsFromJSONTyped,
  GetWeb3SolanaCollectionTensorBidResponseBidsToJSON,
} from './GetWeb3SolanaCollectionTensorBidResponseBids.ts';

export interface GetWeb3SolanaCollectionTensorBidResponse {
  slug: string;
  bids: Array<GetWeb3SolanaCollectionTensorBidResponseBids>;
}

export function GetWeb3SolanaCollectionTensorBidResponseFromJSON(json: any): GetWeb3SolanaCollectionTensorBidResponse {
  return GetWeb3SolanaCollectionTensorBidResponseFromJSONTyped(json, false);
}

export function GetWeb3SolanaCollectionTensorBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3SolanaCollectionTensorBidResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'bids': ((json['bids'] as Array<any>).map(GetWeb3SolanaCollectionTensorBidResponseBidsFromJSON)),
  };
}

export function GetWeb3SolanaCollectionTensorBidResponseToJSON(value?: GetWeb3SolanaCollectionTensorBidResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'bids': ((value.bids as Array<any>).map(GetWeb3SolanaCollectionTensorBidResponseBidsToJSON)),
  };
}

