import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProDepthResponseAsks,
  GetVaultMarketProDepthResponseAsksFromJSON,
  GetVaultMarketProDepthResponseAsksFromJSONTyped,
  GetVaultMarketProDepthResponseAsksToJSON,
} from './GetVaultMarketProDepthResponseAsks.ts';
import {
  GetVaultMarketProDepthResponseBids,
  GetVaultMarketProDepthResponseBidsFromJSON,
  GetVaultMarketProDepthResponseBidsFromJSONTyped,
  GetVaultMarketProDepthResponseBidsToJSON,
} from './GetVaultMarketProDepthResponseBids.ts';

export interface GetVaultMarketProDepthResponse {
  bids: Array<GetVaultMarketProDepthResponseBids>;
  asks: Array<GetVaultMarketProDepthResponseAsks>;
  bestBidCents: number;
  bestAskCents: number;
  spreadCents?: number | null;
  bidUnits: number;
  askUnits: number;
}

export function GetVaultMarketProDepthResponseFromJSON(json: any): GetVaultMarketProDepthResponse {
  return GetVaultMarketProDepthResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProDepthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProDepthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bids': ((json['bids'] as Array<any>).map(GetVaultMarketProDepthResponseBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetVaultMarketProDepthResponseAsksFromJSON)),
    'bestBidCents': json['bestBidCents'],
    'bestAskCents': json['bestAskCents'],
    'spreadCents': !exists(json, 'spreadCents') ? undefined : json['spreadCents'],
    'bidUnits': json['bidUnits'],
    'askUnits': json['askUnits'],
  };
}

export function GetVaultMarketProDepthResponseToJSON(value?: GetVaultMarketProDepthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bids': ((value.bids as Array<any>).map(GetVaultMarketProDepthResponseBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetVaultMarketProDepthResponseAsksToJSON)),
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'spreadCents': value.spreadCents,
    'bidUnits': value.bidUnits,
    'askUnits': value.askUnits,
  };
}

