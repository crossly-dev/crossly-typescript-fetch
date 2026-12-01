/** A standing view of the whole floor, for a first frame. */
export interface GetSpatialSceneWarehouseResponseDataCamera {
	position: Array<number>;
	target: Array<number>;
}
export function GetSpatialSceneWarehouseResponseDataCameraFromJSON(json: any): GetSpatialSceneWarehouseResponseDataCamera {
	return GetSpatialSceneWarehouseResponseDataCameraFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataCameraFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataCamera {
	if (json == null) return json;
	return {
		'position': json['position'],
		'target': json['target'],
	};
}
export function GetSpatialSceneWarehouseResponseDataCameraToJSON(value?: GetSpatialSceneWarehouseResponseDataCamera | null): any {
	if (value == null) return value;
	return {
		'position': value.position,
		'target': value.target,
	};
}
