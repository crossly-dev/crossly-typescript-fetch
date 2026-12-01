import { exists, mapValues } from '../../runtime.ts';
export interface DeleteTeamRoleResponseData {
  ok: boolean;
  detached: number;
}

export function DeleteTeamRoleResponseDataFromJSON(json: any): DeleteTeamRoleResponseData {
  return DeleteTeamRoleResponseDataFromJSONTyped(json, false);
}

export function DeleteTeamRoleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteTeamRoleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'detached': json['detached'],
  };
}

export function DeleteTeamRoleResponseDataToJSON(value?: DeleteTeamRoleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'detached': value.detached,
  };
}

