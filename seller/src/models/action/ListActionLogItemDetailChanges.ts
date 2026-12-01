import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemDetailChanges {
  field: string;
}

export function ListActionLogItemDetailChangesFromJSON(json: any): ListActionLogItemDetailChanges {
  return ListActionLogItemDetailChangesFromJSONTyped(json, false);
}

export function ListActionLogItemDetailChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailChanges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'field': json['field'],
  };
}

export function ListActionLogItemDetailChangesToJSON(value?: ListActionLogItemDetailChanges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'field': value.field,
  };
}

