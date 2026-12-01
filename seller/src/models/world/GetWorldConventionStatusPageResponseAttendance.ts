import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionStatusPageResponseAttendance {
  walkIns: number;
}

export function GetWorldConventionStatusPageResponseAttendanceFromJSON(json: any): GetWorldConventionStatusPageResponseAttendance {
  return GetWorldConventionStatusPageResponseAttendanceFromJSONTyped(json, false);
}

export function GetWorldConventionStatusPageResponseAttendanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseAttendance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walkIns': json['walkIns'],
  };
}

export function GetWorldConventionStatusPageResponseAttendanceToJSON(value?: GetWorldConventionStatusPageResponseAttendance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walkIns': value.walkIns,
  };
}

