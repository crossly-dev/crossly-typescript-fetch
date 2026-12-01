import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareSeryBookResponseBids,
  GetVaultMarketShareSeryBookResponseBidsFromJSON,
  GetVaultMarketShareSeryBookResponseBidsFromJSONTyped,
  GetVaultMarketShareSeryBookResponseBidsToJSON,
} from './GetVaultMarketShareSeryBookResponseBids.ts';

export interface GetVaultMarketShareSeryBookResponse {
  bids: Array<GetVaultMarketShareSeryBookResponseBids>;
  asks: Array<GetVaultMarketShareSeryBookResponseBids>;
  bestBidCents: number;
  bestAskCents: number;
}

export function GetVaultMarketShareSeryBookResponseFromJSON(json: any): GetVaultMarketShareSeryBookResponse {
  return GetVaultMarketShareSeryBookResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bids': ((json['bids'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
    'bestBidCents': json['bestBidCents'],
    'bestAskCents': json['bestAskCents'],
  };
}

export function GetVaultMarketShareSeryBookResponseToJSON(value?: GetVaultMarketShareSeryBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bids': ((value.bids as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
  };
}

