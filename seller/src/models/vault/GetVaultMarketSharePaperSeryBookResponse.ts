import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSharePaperSeryBookResponseHouse,
  GetVaultMarketSharePaperSeryBookResponseHouseFromJSON,
  GetVaultMarketSharePaperSeryBookResponseHouseFromJSONTyped,
  GetVaultMarketSharePaperSeryBookResponseHouseToJSON,
} from './GetVaultMarketSharePaperSeryBookResponseHouse.ts';
import {
  GetVaultMarketShareSeryBookResponseBids,
  GetVaultMarketShareSeryBookResponseBidsFromJSON,
  GetVaultMarketShareSeryBookResponseBidsFromJSONTyped,
  GetVaultMarketShareSeryBookResponseBidsToJSON,
} from './GetVaultMarketShareSeryBookResponseBids.ts';

export interface GetVaultMarketSharePaperSeryBookResponse {
  note: string;
  bids: Array<GetVaultMarketShareSeryBookResponseBids>;
  asks: Array<GetVaultMarketShareSeryBookResponseBids>;
  bestBidCents: number;
  bestAskCents: number;
  referenceCents: number;
  house: GetVaultMarketSharePaperSeryBookResponseHouse;
}

export function GetVaultMarketSharePaperSeryBookResponseFromJSON(json: any): GetVaultMarketSharePaperSeryBookResponse {
  return GetVaultMarketSharePaperSeryBookResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSharePaperSeryBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePaperSeryBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': json['note'],
    'bids': ((json['bids'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsFromJSON)),
    'bestBidCents': json['bestBidCents'],
    'bestAskCents': json['bestAskCents'],
    'referenceCents': json['referenceCents'],
    'house': GetVaultMarketSharePaperSeryBookResponseHouseFromJSON(json['house']),
  };
}

export function GetVaultMarketSharePaperSeryBookResponseToJSON(value?: GetVaultMarketSharePaperSeryBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
    'bids': ((value.bids as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetVaultMarketShareSeryBookResponseBidsToJSON)),
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'referenceCents': value.referenceCents,
    'house': GetVaultMarketSharePaperSeryBookResponseHouseToJSON(value.house),
  };
}

