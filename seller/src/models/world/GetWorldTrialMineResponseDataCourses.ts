import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTrialLeaderboardResponseDataCourse,
  GetWorldTrialLeaderboardResponseDataCourseFromJSON,
  GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped,
  GetWorldTrialLeaderboardResponseDataCourseToJSON,
} from './GetWorldTrialLeaderboardResponseDataCourse.ts';
import {
  GetWorldTrialMineResponseDataCoursesAllTime,
  GetWorldTrialMineResponseDataCoursesAllTimeFromJSON,
  GetWorldTrialMineResponseDataCoursesAllTimeFromJSONTyped,
  GetWorldTrialMineResponseDataCoursesAllTimeToJSON,
} from './GetWorldTrialMineResponseDataCoursesAllTime.ts';
import {
  GetWorldTrialMineResponseDataCoursesWeek,
  GetWorldTrialMineResponseDataCoursesWeekFromJSON,
  GetWorldTrialMineResponseDataCoursesWeekFromJSONTyped,
  GetWorldTrialMineResponseDataCoursesWeekToJSON,
} from './GetWorldTrialMineResponseDataCoursesWeek.ts';

export interface GetWorldTrialMineResponseDataCourses {
  course: GetWorldTrialLeaderboardResponseDataCourse;
  week?: GetWorldTrialMineResponseDataCoursesWeek | null;
  allTime?: GetWorldTrialMineResponseDataCoursesAllTime | null;
}

export function GetWorldTrialMineResponseDataCoursesFromJSON(json: any): GetWorldTrialMineResponseDataCourses {
  return GetWorldTrialMineResponseDataCoursesFromJSONTyped(json, false);
}

export function GetWorldTrialMineResponseDataCoursesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseDataCourses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'course': GetWorldTrialLeaderboardResponseDataCourseFromJSON(json['course']),
    'week': !exists(json, 'week') ? undefined : GetWorldTrialMineResponseDataCoursesWeekFromJSON(json['week']),
    'allTime': !exists(json, 'allTime') ? undefined : GetWorldTrialMineResponseDataCoursesAllTimeFromJSON(json['allTime']),
  };
}

export function GetWorldTrialMineResponseDataCoursesToJSON(value?: GetWorldTrialMineResponseDataCourses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'course': GetWorldTrialLeaderboardResponseDataCourseToJSON(value.course),
    'week': GetWorldTrialMineResponseDataCoursesWeekToJSON(value.week),
    'allTime': GetWorldTrialMineResponseDataCoursesAllTimeToJSON(value.allTime),
  };
}

