import { exists, mapValues } from '../../runtime.ts';
export interface WithdrawnObject {
  withdrawn: boolean;
}

export function WithdrawnObjectFromJSON(json: any): WithdrawnObject {
  return WithdrawnObjectFromJSONTyped(json, false);
}

export function WithdrawnObjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): WithdrawnObject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withdrawn': json['withdrawn'],
  };
}

export function WithdrawnObjectToJSON(value?: WithdrawnObject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withdrawn': value.withdrawn,
  };
}

