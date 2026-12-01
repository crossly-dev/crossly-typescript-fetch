import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkResponseDataOverallMetrics,
  GetAnalyticBenchmarkResponseDataOverallMetricsFromJSON,
  GetAnalyticBenchmarkResponseDataOverallMetricsFromJSONTyped,
  GetAnalyticBenchmarkResponseDataOverallMetricsToJSON,
} from './GetAnalyticBenchmarkResponseDataOverallMetrics.ts';

/**
 * Every platform, every category.
 */
export interface GetAnalyticBenchmarkResponseDataOverall {
  /**
   * A platform id, or `*` for every platform.
   */
  platform: string;
  /**
   * A top-level category, or `*` for every category.
   */
  category: string;
  metrics: GetAnalyticBenchmarkResponseDataOverallMetrics;
}

export function GetAnalyticBenchmarkResponseDataOverallFromJSON(json: any): GetAnalyticBenchmarkResponseDataOverall {
  return GetAnalyticBenchmarkResponseDataOverallFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataOverallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataOverall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'category': json['category'],
    'metrics': GetAnalyticBenchmarkResponseDataOverallMetricsFromJSON(json['metrics']),
  };
}

export function GetAnalyticBenchmarkResponseDataOverallToJSON(value?: GetAnalyticBenchmarkResponseDataOverall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'category': value.category,
    'metrics': GetAnalyticBenchmarkResponseDataOverallMetricsToJSON(value.metrics),
  };
}

