import { exists, mapValues } from '../../runtime.ts';
export interface PathBase64 {
  path: string;
  base64: string;
}

export function PathBase64FromJSON(json: any): PathBase64 {
  return PathBase64FromJSONTyped(json, false);
}

export function PathBase64FromJSONTyped(json: any, ignoreDiscriminator: boolean): PathBase64 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'base64': json['base64'],
  };
}

export function PathBase64ToJSON(value?: PathBase64 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'base64': value.base64,
  };
}

