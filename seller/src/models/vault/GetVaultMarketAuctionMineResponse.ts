import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketAuctionMineResponseBidding,
  GetVaultMarketAuctionMineResponseBiddingFromJSON,
  GetVaultMarketAuctionMineResponseBiddingFromJSONTyped,
  GetVaultMarketAuctionMineResponseBiddingToJSON,
} from './GetVaultMarketAuctionMineResponseBidding.ts';
import {
  GetVaultMarketAuctionMineResponseConsigned,
  GetVaultMarketAuctionMineResponseConsignedFromJSON,
  GetVaultMarketAuctionMineResponseConsignedFromJSONTyped,
  GetVaultMarketAuctionMineResponseConsignedToJSON,
} from './GetVaultMarketAuctionMineResponseConsigned.ts';

export interface GetVaultMarketAuctionMineResponse {
  consigned: Array<GetVaultMarketAuctionMineResponseConsigned>;
  bidding: Array<GetVaultMarketAuctionMineResponseBidding>;
}

export function GetVaultMarketAuctionMineResponseFromJSON(json: any): GetVaultMarketAuctionMineResponse {
  return GetVaultMarketAuctionMineResponseFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'consigned': ((json['consigned'] as Array<any>).map(GetVaultMarketAuctionMineResponseConsignedFromJSON)),
    'bidding': ((json['bidding'] as Array<any>).map(GetVaultMarketAuctionMineResponseBiddingFromJSON)),
  };
}

export function GetVaultMarketAuctionMineResponseToJSON(value?: GetVaultMarketAuctionMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'consigned': ((value.consigned as Array<any>).map(GetVaultMarketAuctionMineResponseConsignedToJSON)),
    'bidding': ((value.bidding as Array<any>).map(GetVaultMarketAuctionMineResponseBiddingToJSON)),
  };
}

