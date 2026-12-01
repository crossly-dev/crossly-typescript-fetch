import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOfferResponseDataDiscountBands {
  band: GetAnalyticOfferResponseDataDiscountBandsBandEnum;
  /**
   * Net profit per offer received in the band.
   */
  netPerOfferCents?: number | null;
  received: number;
  accepted: number;
  declined: number;
  countered: number;
  expired: number;
  open: number;
  /**
   * accepted + declined + countered + expired.
   */
  decided: number;
  converted: number;
  acceptRate?: number | null;
  convertRate?: number | null;
  avgPctOfAsk?: number | null;
  grossCents: number;
  netProfitCents: number;
  discountGivenCents: number;
}

export enum GetAnalyticOfferResponseDataDiscountBandsBandEnum {
  _05 = '0-5%',
  _510 = '5-10%',
  _1015 = '10-15%',
  _1520 = '15-20%',
  _2030 = '20-30%',
  _30 = '30%+'
}

export function GetAnalyticOfferResponseDataDiscountBandsFromJSON(json: any): GetAnalyticOfferResponseDataDiscountBands {
  return GetAnalyticOfferResponseDataDiscountBandsFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataDiscountBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataDiscountBands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'band': json['band'],
    'netPerOfferCents': !exists(json, 'netPerOfferCents') ? undefined : json['netPerOfferCents'],
    'received': json['received'],
    'accepted': json['accepted'],
    'declined': json['declined'],
    'countered': json['countered'],
    'expired': json['expired'],
    'open': json['open'],
    'decided': json['decided'],
    'converted': json['converted'],
    'acceptRate': !exists(json, 'acceptRate') ? undefined : json['acceptRate'],
    'convertRate': !exists(json, 'convertRate') ? undefined : json['convertRate'],
    'avgPctOfAsk': !exists(json, 'avgPctOfAsk') ? undefined : json['avgPctOfAsk'],
    'grossCents': json['grossCents'],
    'netProfitCents': json['netProfitCents'],
    'discountGivenCents': json['discountGivenCents'],
  };
}

export function GetAnalyticOfferResponseDataDiscountBandsToJSON(value?: GetAnalyticOfferResponseDataDiscountBands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'band': value.band,
    'netPerOfferCents': value.netPerOfferCents,
    'received': value.received,
    'accepted': value.accepted,
    'declined': value.declined,
    'countered': value.countered,
    'expired': value.expired,
    'open': value.open,
    'decided': value.decided,
    'converted': value.converted,
    'acceptRate': value.acceptRate,
    'convertRate': value.convertRate,
    'avgPctOfAsk': value.avgPctOfAsk,
    'grossCents': value.grossCents,
    'netProfitCents': value.netProfitCents,
    'discountGivenCents': value.discountGivenCents,
  };
}

