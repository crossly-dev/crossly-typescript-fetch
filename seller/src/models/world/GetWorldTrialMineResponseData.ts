import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTrialMineResponseDataCourses,
  GetWorldTrialMineResponseDataCoursesFromJSON,
  GetWorldTrialMineResponseDataCoursesFromJSONTyped,
  GetWorldTrialMineResponseDataCoursesToJSON,
} from './GetWorldTrialMineResponseDataCourses.ts';

export interface GetWorldTrialMineResponseData {
  week: string;
  courses: Array<GetWorldTrialMineResponseDataCourses>;
}

export function GetWorldTrialMineResponseDataFromJSON(json: any): GetWorldTrialMineResponseData {
  return GetWorldTrialMineResponseDataFromJSONTyped(json, false);
}

export function GetWorldTrialMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'week': json['week'],
    'courses': ((json['courses'] as Array<any>).map(GetWorldTrialMineResponseDataCoursesFromJSON)),
  };
}

export function GetWorldTrialMineResponseDataToJSON(value?: GetWorldTrialMineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'week': value.week,
    'courses': ((value.courses as Array<any>).map(GetWorldTrialMineResponseDataCoursesToJSON)),
  };
}

