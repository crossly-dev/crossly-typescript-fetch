import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount,
  AverageCountFromJSON,
  AverageCountFromJSONTyped,
  AverageCountToJSON,
} from '../common/AverageCount.ts';
import {
  GetWorldGamePackageResponseDataStatsReports,
  GetWorldGamePackageResponseDataStatsReportsFromJSON,
  GetWorldGamePackageResponseDataStatsReportsFromJSONTyped,
  GetWorldGamePackageResponseDataStatsReportsToJSON,
} from './GetWorldGamePackageResponseDataStatsReports.ts';
import {
  GetWorldGamePackageResponseDataStatsRewards,
  GetWorldGamePackageResponseDataStatsRewardsFromJSON,
  GetWorldGamePackageResponseDataStatsRewardsFromJSONTyped,
  GetWorldGamePackageResponseDataStatsRewardsToJSON,
} from './GetWorldGamePackageResponseDataStatsRewards.ts';
import {
  GetWorldGamePackageResponseDataStatsSales,
  GetWorldGamePackageResponseDataStatsSalesFromJSON,
  GetWorldGamePackageResponseDataStatsSalesFromJSONTyped,
  GetWorldGamePackageResponseDataStatsSalesToJSON,
} from './GetWorldGamePackageResponseDataStatsSales.ts';

export interface GetWorldGamePackageStatResponseDataTotals {
  days: number;
  players: number;
  rounds: number;
  placed: number;
  rewards: Array<GetWorldGamePackageResponseDataStatsRewards>;
  sales: Array<GetWorldGamePackageResponseDataStatsSales>;
  contests: number;
  returning: number;
  retention?: number | null;
  reports: GetWorldGamePackageResponseDataStatsReports;
  stars: AverageCount;
}

export function GetWorldGamePackageStatResponseDataTotalsFromJSON(json: any): GetWorldGamePackageStatResponseDataTotals {
  return GetWorldGamePackageStatResponseDataTotalsFromJSONTyped(json, false);
}

export function GetWorldGamePackageStatResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'players': json['players'],
    'rounds': json['rounds'],
    'placed': json['placed'],
    'rewards': ((json['rewards'] as Array<any>).map(GetWorldGamePackageResponseDataStatsRewardsFromJSON)),
    'sales': ((json['sales'] as Array<any>).map(GetWorldGamePackageResponseDataStatsSalesFromJSON)),
    'contests': json['contests'],
    'returning': json['returning'],
    'retention': !exists(json, 'retention') ? undefined : json['retention'],
    'reports': GetWorldGamePackageResponseDataStatsReportsFromJSON(json['reports']),
    'stars': AverageCountFromJSON(json['stars']),
  };
}

export function GetWorldGamePackageStatResponseDataTotalsToJSON(value?: GetWorldGamePackageStatResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'players': value.players,
    'rounds': value.rounds,
    'placed': value.placed,
    'rewards': ((value.rewards as Array<any>).map(GetWorldGamePackageResponseDataStatsRewardsToJSON)),
    'sales': ((value.sales as Array<any>).map(GetWorldGamePackageResponseDataStatsSalesToJSON)),
    'contests': value.contests,
    'returning': value.returning,
    'retention': value.retention,
    'reports': GetWorldGamePackageResponseDataStatsReportsToJSON(value.reports),
    'stars': AverageCountToJSON(value.stars),
  };
}

