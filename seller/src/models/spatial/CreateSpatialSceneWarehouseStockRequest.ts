export interface CreateSpatialSceneWarehouseStockRequest {
	nodeId: string;
	inventoryItemId: string;
	inventoryUnitId?: string | null;
}
export function CreateSpatialSceneWarehouseStockRequestFromJSON(json: any): CreateSpatialSceneWarehouseStockRequest {
	return CreateSpatialSceneWarehouseStockRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneWarehouseStockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneWarehouseStockRequest {
	if (json == null) return json;
	return {
		'nodeId': json['nodeId'],
		'inventoryItemId': json['inventoryItemId'],
		'inventoryUnitId': json['inventoryUnitId'] ?? undefined,
	};
}
export function CreateSpatialSceneWarehouseStockRequestToJSON(value?: CreateSpatialSceneWarehouseStockRequest | null): any {
	if (value == null) return value;
	return {
		'nodeId': value.nodeId,
		'inventoryItemId': value.inventoryItemId,
		'inventoryUnitId': value.inventoryUnitId,
	};
}
