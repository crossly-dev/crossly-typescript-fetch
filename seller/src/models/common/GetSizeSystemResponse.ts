import { exists, mapValues } from '../../runtime.ts';
export interface GetSizeSystemResponse {
  sizeSystems: Array<string>;
}

export function GetSizeSystemResponseFromJSON(json: any): GetSizeSystemResponse {
  return GetSizeSystemResponseFromJSONTyped(json, false);
}

export function GetSizeSystemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSizeSystemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sizeSystems': json['sizeSystems'],
  };
}

export function GetSizeSystemResponseToJSON(value?: GetSizeSystemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sizeSystems': value.sizeSystems,
  };
}

