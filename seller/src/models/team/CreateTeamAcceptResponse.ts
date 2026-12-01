import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamAcceptResponse {
  ok: boolean;
  ownerUserId: string;
  role: string;
  scopes: Array<string>;
}

export function CreateTeamAcceptResponseFromJSON(json: any): CreateTeamAcceptResponse {
  return CreateTeamAcceptResponseFromJSONTyped(json, false);
}

export function CreateTeamAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'ownerUserId': json['ownerUserId'],
    'role': json['role'],
    'scopes': json['scopes'],
  };
}

export function CreateTeamAcceptResponseToJSON(value?: CreateTeamAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'ownerUserId': value.ownerUserId,
    'role': value.role,
    'scopes': value.scopes,
  };
}

