export interface DeleteSpatialSceneWarehouseStockRequest {
	inventoryItemId: string;
	inventoryUnitId?: string | null;
}
export function DeleteSpatialSceneWarehouseStockRequestFromJSON(json: any): DeleteSpatialSceneWarehouseStockRequest {
	return DeleteSpatialSceneWarehouseStockRequestFromJSONTyped(json, false);
}
export function DeleteSpatialSceneWarehouseStockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneWarehouseStockRequest {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'inventoryUnitId': json['inventoryUnitId'] ?? undefined,
	};
}
export function DeleteSpatialSceneWarehouseStockRequestToJSON(value?: DeleteSpatialSceneWarehouseStockRequest | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'inventoryUnitId': value.inventoryUnitId,
	};
}
