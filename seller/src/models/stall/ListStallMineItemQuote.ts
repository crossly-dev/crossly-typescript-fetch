import { exists, mapValues } from '../../runtime.ts';
import {
  ListStallMineItemQuoteLines,
  ListStallMineItemQuoteLinesFromJSON,
  ListStallMineItemQuoteLinesFromJSONTyped,
  ListStallMineItemQuoteLinesToJSON,
} from './ListStallMineItemQuoteLines.ts';

export interface ListStallMineItemQuote {
  /**
   * 'day' rate or 'night' rate, per unit.
   */
  rate: ListStallMineItemQuoteRateEnum;
  count: number;
  /**
   * What each unit costs, in order.
   */
  unitCents: Array<number>;
  lines: Array<ListStallMineItemQuoteLines>;
  totalCents: number;
  premiumMultiplier: number;
  demandPricing: boolean;
  mode: ListStallMineItemQuoteModeEnum;
  /**
   * Owner's share of stall sales, bps; 0 in rent mode.
   */
  shareBps: number;
}

export enum ListStallMineItemQuoteRateEnum {
  Day = 'day',
  Night = 'night'
}/**
*/
export enum ListStallMineItemQuoteModeEnum {
  Share = 'share',
  Both = 'both',
  Rent = 'rent'
}

export function ListStallMineItemQuoteFromJSON(json: any): ListStallMineItemQuote {
  return ListStallMineItemQuoteFromJSONTyped(json, false);
}

export function ListStallMineItemQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItemQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rate': json['rate'],
    'count': json['count'],
    'unitCents': json['unitCents'],
    'lines': ((json['lines'] as Array<any>).map(ListStallMineItemQuoteLinesFromJSON)),
    'totalCents': json['totalCents'],
    'premiumMultiplier': json['premiumMultiplier'],
    'demandPricing': json['demandPricing'],
    'mode': json['mode'],
    'shareBps': json['shareBps'],
  };
}

export function ListStallMineItemQuoteToJSON(value?: ListStallMineItemQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rate': value.rate,
    'count': value.count,
    'unitCents': value.unitCents,
    'lines': ((value.lines as Array<any>).map(ListStallMineItemQuoteLinesToJSON)),
    'totalCents': value.totalCents,
    'premiumMultiplier': value.premiumMultiplier,
    'demandPricing': value.demandPricing,
    'mode': value.mode,
    'shareBps': value.shareBps,
  };
}

