import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseDataKpisOffersDelta,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersDeltaToJSON,
} from '../analytic/GetAnalyticOfferResponseDataKpisOffersDelta.ts';

export interface GetInventorySellThroughResponseDataComparison {
  /**
   * Always null: a relative change of a rate is not reported. Read `pp`.
   */
  pctChange: any | null;
  /**
   * Percentage points, null when not comparable.
   */
  pp?: number | null;
  comparable: boolean;
  reason?: string | null;
  delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}

export function GetInventorySellThroughResponseDataComparisonFromJSON(json: any): GetInventorySellThroughResponseDataComparison {
  return GetInventorySellThroughResponseDataComparisonFromJSONTyped(json, false);
}

export function GetInventorySellThroughResponseDataComparisonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponseDataComparison {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pctChange': json['pctChange'],
    'pp': !exists(json, 'pp') ? undefined : json['pp'],
    'comparable': json['comparable'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
  };
}

export function GetInventorySellThroughResponseDataComparisonToJSON(value?: GetInventorySellThroughResponseDataComparison | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pctChange': value.pctChange,
    'pp': value.pp,
    'comparable': value.comparable,
    'reason': value.reason,
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
  };
}

