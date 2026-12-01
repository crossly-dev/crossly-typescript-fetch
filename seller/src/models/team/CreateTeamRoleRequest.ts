import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamRoleRequest {
  name: string;
  permissions: Array<string>;
  description?: string | null;
}

export function CreateTeamRoleRequestFromJSON(json: any): CreateTeamRoleRequest {
  return CreateTeamRoleRequestFromJSONTyped(json, false);
}

export function CreateTeamRoleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'permissions': json['permissions'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function CreateTeamRoleRequestToJSON(value?: CreateTeamRoleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'permissions': value.permissions,
    'description': value.description,
  };
}

