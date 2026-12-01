import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTrialLeaderboardResponseDataCourse,
  GetWorldTrialLeaderboardResponseDataCourseFromJSON,
  GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped,
  GetWorldTrialLeaderboardResponseDataCourseToJSON,
} from './GetWorldTrialLeaderboardResponseDataCourse.ts';
import {
  GetWorldTrialLeaderboardResponseDataWeekly,
  GetWorldTrialLeaderboardResponseDataWeeklyFromJSON,
  GetWorldTrialLeaderboardResponseDataWeeklyFromJSONTyped,
  GetWorldTrialLeaderboardResponseDataWeeklyToJSON,
} from './GetWorldTrialLeaderboardResponseDataWeekly.ts';

export interface GetWorldTrialLeaderboardResponseData {
  course: GetWorldTrialLeaderboardResponseDataCourse;
  /**
   * The week shown (its Monday, YYYY-MM-DD).
   */
  week: string;
  weekly: Array<GetWorldTrialLeaderboardResponseDataWeekly>;
  allTime: Array<GetWorldTrialLeaderboardResponseDataWeekly>;
}

export function GetWorldTrialLeaderboardResponseDataFromJSON(json: any): GetWorldTrialLeaderboardResponseData {
  return GetWorldTrialLeaderboardResponseDataFromJSONTyped(json, false);
}

export function GetWorldTrialLeaderboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'course': GetWorldTrialLeaderboardResponseDataCourseFromJSON(json['course']),
    'week': json['week'],
    'weekly': ((json['weekly'] as Array<any>).map(GetWorldTrialLeaderboardResponseDataWeeklyFromJSON)),
    'allTime': ((json['allTime'] as Array<any>).map(GetWorldTrialLeaderboardResponseDataWeeklyFromJSON)),
  };
}

export function GetWorldTrialLeaderboardResponseDataToJSON(value?: GetWorldTrialLeaderboardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'course': GetWorldTrialLeaderboardResponseDataCourseToJSON(value.course),
    'week': value.week,
    'weekly': ((value.weekly as Array<any>).map(GetWorldTrialLeaderboardResponseDataWeeklyToJSON)),
    'allTime': ((value.allTime as Array<any>).map(GetWorldTrialLeaderboardResponseDataWeeklyToJSON)),
  };
}

