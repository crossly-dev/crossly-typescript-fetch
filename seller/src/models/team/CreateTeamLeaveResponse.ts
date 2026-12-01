import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamLeaveResponse {
  ok: boolean;
  leftCount: number;
}

export function CreateTeamLeaveResponseFromJSON(json: any): CreateTeamLeaveResponse {
  return CreateTeamLeaveResponseFromJSONTyped(json, false);
}

export function CreateTeamLeaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamLeaveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'leftCount': json['leftCount'],
  };
}

export function CreateTeamLeaveResponseToJSON(value?: CreateTeamLeaveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'leftCount': value.leftCount,
  };
}

