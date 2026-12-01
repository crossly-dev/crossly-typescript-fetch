import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticBenchmarkResponseDataByPlatformMetrics {
  medianDaysToSell?: { [key: string]: any; } | null;
  takeRate?: { [key: string]: any; } | null;
  sellThrough90d?: { [key: string]: any; } | null;
  offerDiscount?: { [key: string]: any; } | null;
}

export function GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON(json: any): GetAnalyticBenchmarkResponseDataByPlatformMetrics {
  return GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataByPlatformMetrics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'medianDaysToSell': !exists(json, 'medianDaysToSell') ? undefined : json['medianDaysToSell'],
    'takeRate': !exists(json, 'takeRate') ? undefined : json['takeRate'],
    'sellThrough90d': !exists(json, 'sellThrough90d') ? undefined : json['sellThrough90d'],
    'offerDiscount': !exists(json, 'offerDiscount') ? undefined : json['offerDiscount'],
  };
}

export function GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON(value?: GetAnalyticBenchmarkResponseDataByPlatformMetrics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'medianDaysToSell': value.medianDaysToSell,
    'takeRate': value.takeRate,
    'sellThrough90d': value.sellThrough90d,
    'offerDiscount': value.offerDiscount,
  };
}

