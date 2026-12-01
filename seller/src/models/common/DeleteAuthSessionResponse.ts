import { exists, mapValues } from '../../runtime.ts';
export interface DeleteAuthSessionResponse {
  revokedCount: number;
}

export function DeleteAuthSessionResponseFromJSON(json: any): DeleteAuthSessionResponse {
  return DeleteAuthSessionResponseFromJSONTyped(json, false);
}

export function DeleteAuthSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteAuthSessionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'revokedCount': json['revokedCount'],
  };
}

export function DeleteAuthSessionResponseToJSON(value?: DeleteAuthSessionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'revokedCount': value.revokedCount,
  };
}

