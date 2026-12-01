import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLocationRequest {
  parentId?: string | null;
  kind?: UpdateLocationRequestKindEnum;
  code?: string;
  name?: string | null;
  capacity?: number | null;
  sortOrder?: number;
}

export enum UpdateLocationRequestKindEnum {
  Bin = 'bin',
  Warehouse = 'warehouse',
  Zone = 'zone',
  Shelf = 'shelf'
}

export function UpdateLocationRequestFromJSON(json: any): UpdateLocationRequest {
  return UpdateLocationRequestFromJSONTyped(json, false);
}

export function UpdateLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLocationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'sortOrder': !exists(json, 'sortOrder') ? undefined : json['sortOrder'],
  };
}

export function UpdateLocationRequestToJSON(value?: UpdateLocationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'parentId': value.parentId,
    'kind': value.kind,
    'code': value.code,
    'name': value.name,
    'capacity': value.capacity,
    'sortOrder': value.sortOrder,
  };
}

