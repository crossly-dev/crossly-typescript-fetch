import { exists, mapValues } from '../../runtime.ts';
export interface UpdateTeamRoleRequest {
  name?: string;
  description?: string | null;
  permissions?: Array<string>;
}

export function UpdateTeamRoleRequestFromJSON(json: any): UpdateTeamRoleRequest {
  return UpdateTeamRoleRequestFromJSONTyped(json, false);
}

export function UpdateTeamRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamRoleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'permissions': !exists(json, 'permissions') ? undefined : json['permissions'],
  };
}

export function UpdateTeamRoleRequestToJSON(value?: UpdateTeamRoleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'permissions': value.permissions,
  };
}

