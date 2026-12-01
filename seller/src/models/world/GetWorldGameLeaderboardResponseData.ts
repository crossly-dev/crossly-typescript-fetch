import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameLeaderboardResponseDataScoring,
  GetWorldGameLeaderboardResponseDataScoringFromJSON,
  GetWorldGameLeaderboardResponseDataScoringFromJSONTyped,
  GetWorldGameLeaderboardResponseDataScoringToJSON,
} from './GetWorldGameLeaderboardResponseDataScoring.ts';
import {
  GetWorldGameLeaderboardResponseDataWeek,
  GetWorldGameLeaderboardResponseDataWeekFromJSON,
  GetWorldGameLeaderboardResponseDataWeekFromJSONTyped,
  GetWorldGameLeaderboardResponseDataWeekToJSON,
} from './GetWorldGameLeaderboardResponseDataWeek.ts';

export interface GetWorldGameLeaderboardResponseData {
  packageId: string;
  name: string;
  scoring?: GetWorldGameLeaderboardResponseDataScoring | null;
  weekStartsAt: string;
  week: Array<GetWorldGameLeaderboardResponseDataWeek>;
  all: Array<GetWorldGameLeaderboardResponseDataWeek>;
}

export function GetWorldGameLeaderboardResponseDataFromJSON(json: any): GetWorldGameLeaderboardResponseData {
  return GetWorldGameLeaderboardResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameLeaderboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameLeaderboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'packageId': json['packageId'],
    'name': json['name'],
    'scoring': !exists(json, 'scoring') ? undefined : GetWorldGameLeaderboardResponseDataScoringFromJSON(json['scoring']),
    'weekStartsAt': json['weekStartsAt'],
    'week': ((json['week'] as Array<any>).map(GetWorldGameLeaderboardResponseDataWeekFromJSON)),
    'all': ((json['all'] as Array<any>).map(GetWorldGameLeaderboardResponseDataWeekFromJSON)),
  };
}

export function GetWorldGameLeaderboardResponseDataToJSON(value?: GetWorldGameLeaderboardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'packageId': value.packageId,
    'name': value.name,
    'scoring': GetWorldGameLeaderboardResponseDataScoringToJSON(value.scoring),
    'weekStartsAt': value.weekStartsAt,
    'week': ((value.week as Array<any>).map(GetWorldGameLeaderboardResponseDataWeekToJSON)),
    'all': ((value.all as Array<any>).map(GetWorldGameLeaderboardResponseDataWeekToJSON)),
  };
}

