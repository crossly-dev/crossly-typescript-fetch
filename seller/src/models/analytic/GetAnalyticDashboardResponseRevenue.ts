import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseDataKpisOffersDelta,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersDeltaToJSON,
} from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';

export interface GetAnalyticDashboardResponseRevenue {
  current: number;
  previous: number;
  pctChange?: number | null;
  delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}

export function GetAnalyticDashboardResponseRevenueFromJSON(json: any): GetAnalyticDashboardResponseRevenue {
  return GetAnalyticDashboardResponseRevenueFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseRevenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseRevenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': json['current'],
    'previous': json['previous'],
    'pctChange': !exists(json, 'pctChange') ? undefined : json['pctChange'],
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
  };
}

export function GetAnalyticDashboardResponseRevenueToJSON(value?: GetAnalyticDashboardResponseRevenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': value.current,
    'previous': value.previous,
    'pctChange': value.pctChange,
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
  };
}

