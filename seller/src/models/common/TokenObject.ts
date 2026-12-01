import { exists, mapValues } from '../../runtime.ts';
export interface TokenObject {
  token: string;
}

export function TokenObjectFromJSON(json: any): TokenObject {
  return TokenObjectFromJSONTyped(json, false);
}

export function TokenObjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): TokenObject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
  };
}

export function TokenObjectToJSON(value?: TokenObject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
  };
}

