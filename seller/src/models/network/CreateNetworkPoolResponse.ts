import { exists, mapValues } from '../../runtime.ts';
export interface CreateNetworkPoolResponse {
  ok: boolean;
  joined: boolean;
}

export function CreateNetworkPoolResponseFromJSON(json: any): CreateNetworkPoolResponse {
  return CreateNetworkPoolResponseFromJSONTyped(json, false);
}

export function CreateNetworkPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNetworkPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'joined': json['joined'],
  };
}

export function CreateNetworkPoolResponseToJSON(value?: CreateNetworkPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'joined': value.joined,
  };
}

