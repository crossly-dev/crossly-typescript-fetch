import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOfferResponseDataTotals {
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
  sent: number;
}

export function GetAnalyticOfferResponseDataTotalsFromJSON(json: any): GetAnalyticOfferResponseDataTotals {
  return GetAnalyticOfferResponseDataTotalsFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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
    'sent': json['sent'],
  };
}

export function GetAnalyticOfferResponseDataTotalsToJSON(value?: GetAnalyticOfferResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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
    'sent': value.sent,
  };
}

