import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticTodayResponseStreak {
  current: number;
  longest: number;
  lastActiveDate?: string | null;
}

export function GetAnalyticTodayResponseStreakFromJSON(json: any): GetAnalyticTodayResponseStreak {
  return GetAnalyticTodayResponseStreakFromJSONTyped(json, false);
}

export function GetAnalyticTodayResponseStreakFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTodayResponseStreak {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': json['current'],
    'longest': json['longest'],
    'lastActiveDate': !exists(json, 'lastActiveDate') ? undefined : json['lastActiveDate'],
  };
}

export function GetAnalyticTodayResponseStreakToJSON(value?: GetAnalyticTodayResponseStreak | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': value.current,
    'longest': value.longest,
    'lastActiveDate': value.lastActiveDate,
  };
}

