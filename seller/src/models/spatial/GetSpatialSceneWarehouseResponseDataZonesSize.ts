export interface GetSpatialSceneWarehouseResponseDataZonesSize {
	x: number;
	z: number;
}
export function GetSpatialSceneWarehouseResponseDataZonesSizeFromJSON(json: any): GetSpatialSceneWarehouseResponseDataZonesSize {
	return GetSpatialSceneWarehouseResponseDataZonesSizeFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataZonesSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataZonesSize {
	if (json == null) return json;
	return {
		'x': json['x'],
		'z': json['z'],
	};
}
export function GetSpatialSceneWarehouseResponseDataZonesSizeToJSON(value?: GetSpatialSceneWarehouseResponseDataZonesSize | null): any {
	if (value == null) return value;
	return {
		'x': value.x,
		'z': value.z,
	};
}
