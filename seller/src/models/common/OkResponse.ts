import { exists, mapValues } from '../../runtime.ts';
export interface OkResponse {
  ok: boolean;
}

export function OkResponseFromJSON(json: any): OkResponse {
  return OkResponseFromJSONTyped(json, false);
}

export function OkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): OkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
  };
}

export function OkResponseToJSON(value?: OkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
  };
}

