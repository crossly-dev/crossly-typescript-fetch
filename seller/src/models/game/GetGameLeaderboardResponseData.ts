import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameLeaderboardResponseDataWeek,
  GetGameLeaderboardResponseDataWeekFromJSON,
  GetGameLeaderboardResponseDataWeekFromJSONTyped,
  GetGameLeaderboardResponseDataWeekToJSON,
} from './GetGameLeaderboardResponseDataWeek.ts';

export interface GetGameLeaderboardResponseData {
  week: Array<GetGameLeaderboardResponseDataWeek>;
  all: Array<GetGameLeaderboardResponseDataWeek>;
  /**
   * ISO start of the current week (Monday 00:00 UTC).
   */
  weekStartsAt: string;
}

export function GetGameLeaderboardResponseDataFromJSON(json: any): GetGameLeaderboardResponseData {
  return GetGameLeaderboardResponseDataFromJSONTyped(json, false);
}

export function GetGameLeaderboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameLeaderboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'week': ((json['week'] as Array<any>).map(GetGameLeaderboardResponseDataWeekFromJSON)),
    'all': ((json['all'] as Array<any>).map(GetGameLeaderboardResponseDataWeekFromJSON)),
    'weekStartsAt': json['weekStartsAt'],
  };
}

export function GetGameLeaderboardResponseDataToJSON(value?: GetGameLeaderboardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'week': ((value.week as Array<any>).map(GetGameLeaderboardResponseDataWeekToJSON)),
    'all': ((value.all as Array<any>).map(GetGameLeaderboardResponseDataWeekToJSON)),
    'weekStartsAt': value.weekStartsAt,
  };
}

