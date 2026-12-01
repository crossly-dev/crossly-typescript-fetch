import { exists, mapValues } from '../../runtime.ts';
/**
 * Your best this week: time, place on the weekly board, laps finished, splits.
 */
export interface GetWorldTrialMineResponseDataCoursesWeek {
  ms: number;
  rank: number;
  laps: number;
  splits: Array<number>;
}

export function GetWorldTrialMineResponseDataCoursesWeekFromJSON(json: any): GetWorldTrialMineResponseDataCoursesWeek {
  return GetWorldTrialMineResponseDataCoursesWeekFromJSONTyped(json, false);
}

export function GetWorldTrialMineResponseDataCoursesWeekFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseDataCoursesWeek {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ms': json['ms'],
    'rank': json['rank'],
    'laps': json['laps'],
    'splits': json['splits'],
  };
}

export function GetWorldTrialMineResponseDataCoursesWeekToJSON(value?: GetWorldTrialMineResponseDataCoursesWeek | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ms': value.ms,
    'rank': value.rank,
    'laps': value.laps,
    'splits': value.splits,
  };
}

