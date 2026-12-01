import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookResponseBookingQuote {
  /**
   * 'day' rate or 'night' rate, per unit.
   */
  rate: CreateStallBookResponseBookingQuoteRateEnum;
  count: number;
  /**
   * What each unit costs, in order.
   */
  unitCents: Array<number>;
  lines: Array<{ [key: string]: any; }>;
  totalCents: number;
  premiumMultiplier: number;
  demandPricing: boolean;
  mode: CreateStallBookResponseBookingQuoteModeEnum;
  /**
   * Owner's share of stall sales, bps; 0 in rent mode.
   */
  shareBps: number;
}

export enum CreateStallBookResponseBookingQuoteRateEnum {
  Day = 'day',
  Night = 'night'
}/**
*/
export enum CreateStallBookResponseBookingQuoteModeEnum {
  Share = 'share',
  Both = 'both',
  Rent = 'rent'
}

export function CreateStallBookResponseBookingQuoteFromJSON(json: any): CreateStallBookResponseBookingQuote {
  return CreateStallBookResponseBookingQuoteFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rate': json['rate'],
    'count': json['count'],
    'unitCents': json['unitCents'],
    'lines': json['lines'],
    'totalCents': json['totalCents'],
    'premiumMultiplier': json['premiumMultiplier'],
    'demandPricing': json['demandPricing'],
    'mode': json['mode'],
    'shareBps': json['shareBps'],
  };
}

export function CreateStallBookResponseBookingQuoteToJSON(value?: CreateStallBookResponseBookingQuote | null): any {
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
    'lines': value.lines,
    'totalCents': value.totalCents,
    'premiumMultiplier': value.premiumMultiplier,
    'demandPricing': value.demandPricing,
    'mode': value.mode,
    'shareBps': value.shareBps,
  };
}

