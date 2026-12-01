import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneWarehouseStockRequest {
  nodeId: string;
  inventoryItemId: string;
  inventoryUnitId?: string | null;
}

export function CreateSpatialSceneWarehouseStockRequestFromJSON(json: any): CreateSpatialSceneWarehouseStockRequest {
  return CreateSpatialSceneWarehouseStockRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneWarehouseStockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneWarehouseStockRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'inventoryItemId': json['inventoryItemId'],
    'inventoryUnitId': !exists(json, 'inventoryUnitId') ? undefined : json['inventoryUnitId'],
  };
}

export function CreateSpatialSceneWarehouseStockRequestToJSON(value?: CreateSpatialSceneWarehouseStockRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'inventoryItemId': value.inventoryItemId,
    'inventoryUnitId': value.inventoryUnitId,
  };
}

