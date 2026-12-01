import { exists, mapValues } from '../../runtime.ts';
export interface CreateLocationRequest {
  code: string;
  /**
   * The location it sits in; omitted or null = a root.
   */
  parentId?: string | null;
  kind?: CreateLocationRequestKindEnum;
  name?: string | null;
  capacity?: number | null;
  /**
   * Omitted = after its last sibling.
   */
  sortOrder?: number;
}

export enum CreateLocationRequestKindEnum {
  Bin = 'bin',
  Warehouse = 'warehouse',
  Zone = 'zone',
  Shelf = 'shelf'
}

export function CreateLocationRequestFromJSON(json: any): CreateLocationRequest {
  return CreateLocationRequestFromJSONTyped(json, false);
}

export function CreateLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLocationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'sortOrder': !exists(json, 'sortOrder') ? undefined : json['sortOrder'],
  };
}

export function CreateLocationRequestToJSON(value?: CreateLocationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'parentId': value.parentId,
    'kind': value.kind,
    'name': value.name,
    'capacity': value.capacity,
    'sortOrder': value.sortOrder,
  };
}

