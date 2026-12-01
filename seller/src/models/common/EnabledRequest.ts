import { exists, mapValues } from '../../runtime.ts';
export interface EnabledRequest {
  enabled: boolean;
}

export function EnabledRequestFromJSON(json: any): EnabledRequest {
  return EnabledRequestFromJSONTyped(json, false);
}

export function EnabledRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnabledRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
  };
}

export function EnabledRequestToJSON(value?: EnabledRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
  };
}

