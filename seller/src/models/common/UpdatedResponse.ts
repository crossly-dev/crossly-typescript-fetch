import { exists, mapValues } from '../../runtime.ts';
export interface UpdatedResponse {
  updated: number;
}

export function UpdatedResponseFromJSON(json: any): UpdatedResponse {
  return UpdatedResponseFromJSONTyped(json, false);
}

export function UpdatedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updated': json['updated'],
  };
}

export function UpdatedResponseToJSON(value?: UpdatedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updated': value.updated,
  };
}

