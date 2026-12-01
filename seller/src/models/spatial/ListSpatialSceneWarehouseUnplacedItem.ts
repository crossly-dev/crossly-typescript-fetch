import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialSceneWarehouseUnplacedItem {
  id: string;
  title: string;
  qty: number;
  sku?: string | null;
}

export function ListSpatialSceneWarehouseUnplacedItemFromJSON(json: any): ListSpatialSceneWarehouseUnplacedItem {
  return ListSpatialSceneWarehouseUnplacedItemFromJSONTyped(json, false);
}

export function ListSpatialSceneWarehouseUnplacedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneWarehouseUnplacedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'qty': json['qty'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function ListSpatialSceneWarehouseUnplacedItemToJSON(value?: ListSpatialSceneWarehouseUnplacedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'qty': value.qty,
    'sku': value.sku,
  };
}

