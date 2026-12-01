import { exists, mapValues } from '../../runtime.ts';
export interface ListLocationsItem {
  id: string;
  storeId?: string | null;
  parentId?: string | null;
  kind: ListLocationsItemKindEnum;
  code: string;
  name?: string | null;
  /**
   * Units it holds at most; null = no limit set.
   */
  capacity?: number | null;
  sortOrder: number;
  archivedAt?: string | null;
  /**
   * Items whose location this is.
   */
  itemCount: number;
  /**
   * Identified units placed here.
   */
  unitCount: number;
  /**
   * Units here: the items' possession, plus placed units of items that live elsewhere.
   */
  used: number;
  createdAt: string;
  updatedAt: string;
}

export enum ListLocationsItemKindEnum {
  Bin = 'bin',
  Warehouse = 'warehouse',
  Zone = 'zone',
  Shelf = 'shelf'
}

export function ListLocationsItemFromJSON(json: any): ListLocationsItem {
  return ListLocationsItemFromJSONTyped(json, false);
}

export function ListLocationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLocationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'kind': json['kind'],
    'code': json['code'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'sortOrder': json['sortOrder'],
    'archivedAt': !exists(json, 'archivedAt') ? undefined : json['archivedAt'],
    'itemCount': json['itemCount'],
    'unitCount': json['unitCount'],
    'used': json['used'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListLocationsItemToJSON(value?: ListLocationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storeId': value.storeId,
    'parentId': value.parentId,
    'kind': value.kind,
    'code': value.code,
    'name': value.name,
    'capacity': value.capacity,
    'sortOrder': value.sortOrder,
    'archivedAt': value.archivedAt,
    'itemCount': value.itemCount,
    'unitCount': value.unitCount,
    'used': value.used,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

