import { exists, mapValues } from '../../runtime.ts';
export interface NameObject {
  name: string;
}

export function NameObjectFromJSON(json: any): NameObject {
  return NameObjectFromJSONTyped(json, false);
}

export function NameObjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): NameObject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function NameObjectToJSON(value?: NameObject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

