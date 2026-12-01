import { exists, mapValues } from '../../runtime.ts';
export interface DeleteSpatialSceneWarehouseStockRequest {
  inventoryItemId: string;
  inventoryUnitId?: string | null;
}

export function DeleteSpatialSceneWarehouseStockRequestFromJSON(json: any): DeleteSpatialSceneWarehouseStockRequest {
  return DeleteSpatialSceneWarehouseStockRequestFromJSONTyped(json, false);
}

export function DeleteSpatialSceneWarehouseStockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneWarehouseStockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'inventoryUnitId': !exists(json, 'inventoryUnitId') ? undefined : json['inventoryUnitId'],
  };
}

export function DeleteSpatialSceneWarehouseStockRequestToJSON(value?: DeleteSpatialSceneWarehouseStockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'inventoryUnitId': value.inventoryUnitId,
  };
}

