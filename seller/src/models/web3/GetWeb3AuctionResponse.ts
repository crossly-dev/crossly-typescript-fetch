import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3AuctionResponseAuction,
  GetWeb3AuctionResponseAuctionFromJSON,
  GetWeb3AuctionResponseAuctionFromJSONTyped,
  GetWeb3AuctionResponseAuctionToJSON,
} from './GetWeb3AuctionResponseAuction.ts';

export interface GetWeb3AuctionResponse {
  auction?: GetWeb3AuctionResponseAuction | null;
}

export function GetWeb3AuctionResponseFromJSON(json: any): GetWeb3AuctionResponse {
  return GetWeb3AuctionResponseFromJSONTyped(json, false);
}

export function GetWeb3AuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3AuctionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auction': !exists(json, 'auction') ? undefined : GetWeb3AuctionResponseAuctionFromJSON(json['auction']),
  };
}

export function GetWeb3AuctionResponseToJSON(value?: GetWeb3AuctionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'auction': GetWeb3AuctionResponseAuctionToJSON(value.auction),
  };
}

