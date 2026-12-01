import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldTrialLeaderboardResponseDataCourse {
  id: string;
  name: string;
  parMs: number;
  rings: number;
  lengthM: number;
}

export function GetWorldTrialLeaderboardResponseDataCourseFromJSON(json: any): GetWorldTrialLeaderboardResponseDataCourse {
  return GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped(json, false);
}

export function GetWorldTrialLeaderboardResponseDataCourseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponseDataCourse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'parMs': json['parMs'],
    'rings': json['rings'],
    'lengthM': json['lengthM'],
  };
}

export function GetWorldTrialLeaderboardResponseDataCourseToJSON(value?: GetWorldTrialLeaderboardResponseDataCourse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'parMs': value.parMs,
    'rings': value.rings,
    'lengthM': value.lengthM,
  };
}

