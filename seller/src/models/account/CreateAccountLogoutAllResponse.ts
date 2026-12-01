import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountLogoutAllResponse {
  ok: boolean;
  revokedCount: number;
}

export function CreateAccountLogoutAllResponseFromJSON(json: any): CreateAccountLogoutAllResponse {
  return CreateAccountLogoutAllResponseFromJSONTyped(json, false);
}

export function CreateAccountLogoutAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountLogoutAllResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'revokedCount': json['revokedCount'],
  };
}

export function CreateAccountLogoutAllResponseToJSON(value?: CreateAccountLogoutAllResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'revokedCount': value.revokedCount,
  };
}

