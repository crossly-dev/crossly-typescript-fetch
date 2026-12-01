import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticBenchmarkResponseDataByPlatform,
  GetAnalyticBenchmarkResponseDataByPlatformFromJSON,
  GetAnalyticBenchmarkResponseDataByPlatformFromJSONTyped,
  GetAnalyticBenchmarkResponseDataByPlatformToJSON,
} from './GetAnalyticBenchmarkResponseDataByPlatform.ts';
import {
  GetAnalyticBenchmarkResponseDataOverall,
  GetAnalyticBenchmarkResponseDataOverallFromJSON,
  GetAnalyticBenchmarkResponseDataOverallFromJSONTyped,
  GetAnalyticBenchmarkResponseDataOverallToJSON,
} from './GetAnalyticBenchmarkResponseDataOverall.ts';

export interface GetAnalyticBenchmarkResponseData {
  /**
   * False when the seller turned sharing off (Settings › Security › Your data): no benchmarks then.
   */
  sharing: boolean;
  /**
   * When the nightly job last ran for this seller; null before the first run.
   */
  computedAt?: string | null;
  sizeBand?: GetAnalyticBenchmarkResponseDataSizeBandEnum;
  minSellers: number;
  windowDays: number;
  overall?: GetAnalyticBenchmarkResponseDataOverall | null;
  /**
   * One group per marketplace (category `*`).
   */
  byPlatform: Array<GetAnalyticBenchmarkResponseDataByPlatform>;
  /**
   * One group per top-level category (platform `*`).
   */
  byCategory: Array<GetAnalyticBenchmarkResponseDataByPlatform>;
}

export enum GetAnalyticBenchmarkResponseDataSizeBandEnum {
  Starter = 'starter',
  Growing = 'growing',
  Established = 'established',
  Power = 'power'
}

export function GetAnalyticBenchmarkResponseDataFromJSON(json: any): GetAnalyticBenchmarkResponseData {
  return GetAnalyticBenchmarkResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticBenchmarkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sharing': json['sharing'],
    'computedAt': !exists(json, 'computedAt') ? undefined : json['computedAt'],
    'sizeBand': !exists(json, 'sizeBand') ? undefined : json['sizeBand'],
    'minSellers': json['minSellers'],
    'windowDays': json['windowDays'],
    'overall': !exists(json, 'overall') ? undefined : GetAnalyticBenchmarkResponseDataOverallFromJSON(json['overall']),
    'byPlatform': ((json['byPlatform'] as Array<any>).map(GetAnalyticBenchmarkResponseDataByPlatformFromJSON)),
    'byCategory': ((json['byCategory'] as Array<any>).map(GetAnalyticBenchmarkResponseDataByPlatformFromJSON)),
  };
}

export function GetAnalyticBenchmarkResponseDataToJSON(value?: GetAnalyticBenchmarkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sharing': value.sharing,
    'computedAt': value.computedAt,
    'sizeBand': value.sizeBand,
    'minSellers': value.minSellers,
    'windowDays': value.windowDays,
    'overall': GetAnalyticBenchmarkResponseDataOverallToJSON(value.overall),
    'byPlatform': ((value.byPlatform as Array<any>).map(GetAnalyticBenchmarkResponseDataByPlatformToJSON)),
    'byCategory': ((value.byCategory as Array<any>).map(GetAnalyticBenchmarkResponseDataByPlatformToJSON)),
  };
}

