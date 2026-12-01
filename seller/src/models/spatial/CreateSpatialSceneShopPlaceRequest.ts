export interface CreateSpatialSceneShopPlaceRequest {
	sectionId: string;
	containerKey: string;
	containerIndex: number;
	slotIndex: number;
	inventoryItemId: string;
	inventoryUnitId?: string | null;
}
export function CreateSpatialSceneShopPlaceRequestFromJSON(json: any): CreateSpatialSceneShopPlaceRequest {
	return CreateSpatialSceneShopPlaceRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneShopPlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneShopPlaceRequest {
	if (json == null) return json;
	return {
		'sectionId': json['sectionId'],
		'containerKey': json['containerKey'],
		'containerIndex': json['containerIndex'],
		'slotIndex': json['slotIndex'],
		'inventoryItemId': json['inventoryItemId'],
		'inventoryUnitId': json['inventoryUnitId'] ?? undefined,
	};
}
export function CreateSpatialSceneShopPlaceRequestToJSON(value?: CreateSpatialSceneShopPlaceRequest | null): any {
	if (value == null) return value;
	return {
		'sectionId': value.sectionId,
		'containerKey': value.containerKey,
		'containerIndex': value.containerIndex,
		'slotIndex': value.slotIndex,
		'inventoryItemId': value.inventoryItemId,
		'inventoryUnitId': value.inventoryUnitId,
	};
}
