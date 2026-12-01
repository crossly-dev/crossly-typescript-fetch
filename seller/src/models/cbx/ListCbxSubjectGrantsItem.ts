import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxSubjectGrantsItem {
  id: string;
  kind: string;
  baseUnits: string;
  remainingBaseUnits: string;
  expiresAt?: string | null;
  createdAt: string;
}

export function ListCbxSubjectGrantsItemFromJSON(json: any): ListCbxSubjectGrantsItem {
  return ListCbxSubjectGrantsItemFromJSONTyped(json, false);
}

export function ListCbxSubjectGrantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectGrantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'baseUnits': json['baseUnits'],
    'remainingBaseUnits': json['remainingBaseUnits'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListCbxSubjectGrantsItemToJSON(value?: ListCbxSubjectGrantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'baseUnits': value.baseUnits,
    'remainingBaseUnits': value.remainingBaseUnits,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
  };
}

