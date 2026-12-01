import { exists, mapValues } from '../../runtime.ts';
export interface GetTypeResponse {
  types: Array<string>;
}

export function GetTypeResponseFromJSON(json: any): GetTypeResponse {
  return GetTypeResponseFromJSONTyped(json, false);
}

export function GetTypeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTypeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'types': json['types'],
  };
}

export function GetTypeResponseToJSON(value?: GetTypeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'types': value.types,
  };
}

