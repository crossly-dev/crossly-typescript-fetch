import { exists, mapValues } from '../../runtime.ts';
export interface IdResponse {
  id: string;
}

export function IdResponseFromJSON(json: any): IdResponse {
  return IdResponseFromJSONTyped(json, false);
}

export function IdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
  };
}

export function IdResponseToJSON(value?: IdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
  };
}

