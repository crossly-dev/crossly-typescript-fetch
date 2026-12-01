import { exists, mapValues } from '../../runtime.ts';
export interface NameObject2 {
  name?: string | null;
}

export function NameObject2FromJSON(json: any): NameObject2 {
  return NameObject2FromJSONTyped(json, false);
}

export function NameObject2FromJSONTyped(json: any, ignoreDiscriminator: boolean): NameObject2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function NameObject2ToJSON(value?: NameObject2 | null): any {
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

