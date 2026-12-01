import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell,
  GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON,
  GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSONTyped,
  GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON,
} from './GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell.ts';

export interface GetAnalyticBenchmarkResponseDataOverallMetrics {
  medianDaysToSell?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null;
  takeRate?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null;
  sellThrough90d?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null;
  offerDiscount?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null;
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsFromJSON(json: any): GetAnalyticBenchmarkResponseDataOverallMetrics {
  return GetAnalyticBenchmarkResponseDataOverallMetricsFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataOverallMetrics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'medianDaysToSell': !exists(json, 'medianDaysToSell') ? undefined : GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json['medianDaysToSell']),
    'takeRate': !exists(json, 'takeRate') ? undefined : GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json['takeRate']),
    'sellThrough90d': !exists(json, 'sellThrough90d') ? undefined : GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json['sellThrough90d']),
    'offerDiscount': !exists(json, 'offerDiscount') ? undefined : GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json['offerDiscount']),
  };
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsToJSON(value?: GetAnalyticBenchmarkResponseDataOverallMetrics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'medianDaysToSell': GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value.medianDaysToSell),
    'takeRate': GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value.takeRate),
    'sellThrough90d': GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value.sellThrough90d),
    'offerDiscount': GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value.offerDiscount),
  };
}

