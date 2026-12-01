import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePlatformPreferenceResponse {
  ok: boolean;
  updated: number;
}

export function UpdatePlatformPreferenceResponseFromJSON(json: any): UpdatePlatformPreferenceResponse {
  return UpdatePlatformPreferenceResponseFromJSONTyped(json, false);
}

export function UpdatePlatformPreferenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePlatformPreferenceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'updated': json['updated'],
  };
}

export function UpdatePlatformPreferenceResponseToJSON(value?: UpdatePlatformPreferenceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'updated': value.updated,
  };
}

