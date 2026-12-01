export interface CreateSpatialScenePlaceResponseData {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	inventoryItemId: string;
	pinned: boolean;
	nodeId: string;
	sceneId: string;
	inventoryUnitId?: string | null;
	slotIndex: number;
}
export function CreateSpatialScenePlaceResponseDataFromJSON(json: any): CreateSpatialScenePlaceResponseData {
	return CreateSpatialScenePlaceResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialScenePlaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialScenePlaceResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'inventoryItemId': json['inventoryItemId'],
		'pinned': json['pinned'],
		'nodeId': json['nodeId'],
		'sceneId': json['sceneId'],
		'inventoryUnitId': json['inventoryUnitId'] ?? undefined,
		'slotIndex': json['slotIndex'],
	};
}
export function CreateSpatialScenePlaceResponseDataToJSON(value?: CreateSpatialScenePlaceResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'inventoryItemId': value.inventoryItemId,
		'pinned': value.pinned,
		'nodeId': value.nodeId,
		'sceneId': value.sceneId,
		'inventoryUnitId': value.inventoryUnitId,
		'slotIndex': value.slotIndex,
	};
}
