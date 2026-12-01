import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamRevokeResponse {
  ok: boolean;
  kind: string;
}

export function CreateTeamRevokeResponseFromJSON(json: any): CreateTeamRevokeResponse {
  return CreateTeamRevokeResponseFromJSONTyped(json, false);
}

export function CreateTeamRevokeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRevokeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'kind': json['kind'],
  };
}

export function CreateTeamRevokeResponseToJSON(value?: CreateTeamRevokeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'kind': value.kind,
  };
}

