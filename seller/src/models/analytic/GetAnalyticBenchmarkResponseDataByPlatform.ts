import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkResponseDataByPlatformMetrics,
  GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON,
  GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSONTyped,
  GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON,
} from './GetAnalyticBenchmarkResponseDataByPlatformMetrics.ts';

export interface GetAnalyticBenchmarkResponseDataByPlatform {
  /**
   * A platform id, or `*` for every platform.
   */
  platform: string;
  /**
   * A top-level category, or `*` for every category.
   */
  category: string;
  metrics: GetAnalyticBenchmarkResponseDataByPlatformMetrics;
}

export function GetAnalyticBenchmarkResponseDataByPlatformFromJSON(json: any): GetAnalyticBenchmarkResponseDataByPlatform {
  return GetAnalyticBenchmarkResponseDataByPlatformFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataByPlatform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'category': json['category'],
    'metrics': GetAnalyticBenchmarkResponseDataByPlatformMetricsFromJSON(json['metrics']),
  };
}

export function GetAnalyticBenchmarkResponseDataByPlatformToJSON(value?: GetAnalyticBenchmarkResponseDataByPlatform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'category': value.category,
    'metrics': GetAnalyticBenchmarkResponseDataByPlatformMetricsToJSON(value.metrics),
  };
}

