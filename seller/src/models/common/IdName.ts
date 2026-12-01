import { exists, mapValues } from '../../runtime.ts';
/**
 * The store that owns the app and is paid what it earns (spec DV1). Null = held until a store is chosen.
 */
export interface IdName {
  id: string;
  name: string;
}

export function IdNameFromJSON(json: any): IdName {
  return IdNameFromJSONTyped(json, false);
}

export function IdNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): IdName {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
  };
}

export function IdNameToJSON(value?: IdName | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
  };
}

