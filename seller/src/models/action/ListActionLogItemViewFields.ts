import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewFields {
  label: string;
}

export function ListActionLogItemViewFieldsFromJSON(json: any): ListActionLogItemViewFields {
  return ListActionLogItemViewFieldsFromJSONTyped(json, false);
}

export function ListActionLogItemViewFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
  };
}

export function ListActionLogItemViewFieldsToJSON(value?: ListActionLogItemViewFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
  };
}

