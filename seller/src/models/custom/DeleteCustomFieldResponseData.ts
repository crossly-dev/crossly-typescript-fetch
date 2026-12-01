import { exists, mapValues } from '../../runtime.ts';
export interface DeleteCustomFieldResponseData {
  deleted: boolean;
  id: string;
  removedValues: number;
}

export function DeleteCustomFieldResponseDataFromJSON(json: any): DeleteCustomFieldResponseData {
  return DeleteCustomFieldResponseDataFromJSONTyped(json, false);
}

export function DeleteCustomFieldResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomFieldResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'id': json['id'],
    'removedValues': json['removedValues'],
  };
}

export function DeleteCustomFieldResponseDataToJSON(value?: DeleteCustomFieldResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'id': value.id,
    'removedValues': value.removedValues,
  };
}

