export interface GetSpatialSceneWarehouseResponseDataStats {
	racks: number;
	capacity: number;
	stocked: number;
}
export function GetSpatialSceneWarehouseResponseDataStatsFromJSON(json: any): GetSpatialSceneWarehouseResponseDataStats {
	return GetSpatialSceneWarehouseResponseDataStatsFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataStats {
	if (json == null) return json;
	return {
		'racks': json['racks'],
		'capacity': json['capacity'],
		'stocked': json['stocked'],
	};
}
export function GetSpatialSceneWarehouseResponseDataStatsToJSON(value?: GetSpatialSceneWarehouseResponseDataStats | null): any {
	if (value == null) return value;
	return {
		'racks': value.racks,
		'capacity': value.capacity,
		'stocked': value.stocked,
	};
}
