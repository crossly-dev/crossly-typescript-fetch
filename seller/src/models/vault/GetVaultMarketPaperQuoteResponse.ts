import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProDepthResponseBids,
  GetVaultMarketProDepthResponseBidsFromJSON,
  GetVaultMarketProDepthResponseBidsFromJSONTyped,
  GetVaultMarketProDepthResponseBidsToJSON,
} from './GetVaultMarketProDepthResponseBids.ts';

export interface GetVaultMarketPaperQuoteResponse {
  playMoney: boolean;
  label: string;
  bookKey: string;
  side: GetVaultMarketPaperQuoteResponseSideEnum;
  quantity: number;
  limitCents?: number | null;
  markCents?: number | null;
  fillableUnits: number;
  avgPriceCents?: number | null;
  notionalCents: number;
  feeCents: number;
  takes: Array<GetVaultMarketProDepthResponseBids>;
  restingUnits: number;
  queueAhead?: number | null;
  halted: boolean;
}

export enum GetVaultMarketPaperQuoteResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketPaperQuoteResponseFromJSON(json: any): GetVaultMarketPaperQuoteResponse {
  return GetVaultMarketPaperQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPaperQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'label': json['label'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'fillableUnits': json['fillableUnits'],
    'avgPriceCents': !exists(json, 'avgPriceCents') ? undefined : json['avgPriceCents'],
    'notionalCents': json['notionalCents'],
    'feeCents': json['feeCents'],
    'takes': ((json['takes'] as Array<any>).map(GetVaultMarketProDepthResponseBidsFromJSON)),
    'restingUnits': json['restingUnits'],
    'queueAhead': !exists(json, 'queueAhead') ? undefined : json['queueAhead'],
    'halted': json['halted'],
  };
}

export function GetVaultMarketPaperQuoteResponseToJSON(value?: GetVaultMarketPaperQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'playMoney': value.playMoney,
    'label': value.label,
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'limitCents': value.limitCents,
    'markCents': value.markCents,
    'fillableUnits': value.fillableUnits,
    'avgPriceCents': value.avgPriceCents,
    'notionalCents': value.notionalCents,
    'feeCents': value.feeCents,
    'takes': ((value.takes as Array<any>).map(GetVaultMarketProDepthResponseBidsToJSON)),
    'restingUnits': value.restingUnits,
    'queueAhead': value.queueAhead,
    'halted': value.halted,
  };
}

