import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
  /**
   * The seller's own value (a fraction 0-1, or days).
   */
  value: number;
  /**
   * How many observations the value is over (listings, sales or offers).
   */
  n: number;
  /**
   * Null when the cohort is under the k-anonymity floor (hidden).
   */
  peers?: { [key: string]: any; } | null;
  /**
   * 0-100: the share of the cohort this seller does better than. Null when hidden.
   */
  betterThanPct?: number | null;
  standing?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellStandingEnum;
}

export enum GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellStandingEnum {
  Top = 'top',
  Above = 'above',
  Below = 'below',
  Bottom = 'bottom'
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSON(json: any): GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
  return GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'n': json['n'],
    'peers': !exists(json, 'peers') ? undefined : json['peers'],
    'betterThanPct': !exists(json, 'betterThanPct') ? undefined : json['betterThanPct'],
    'standing': !exists(json, 'standing') ? undefined : json['standing'],
  };
}

export function GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSellToJSON(value?: GetAnalyticBenchmarkResponseDataOverallMetricsMedianDaysToSell | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'n': value.n,
    'peers': value.peers,
    'betterThanPct': value.betterThanPct,
    'standing': value.standing,
  };
}

