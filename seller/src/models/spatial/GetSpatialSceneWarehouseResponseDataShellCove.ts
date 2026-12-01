export interface GetSpatialSceneWarehouseResponseDataShellCove {
	colour?: string | null;
	intensity: number;
}
export function GetSpatialSceneWarehouseResponseDataShellCoveFromJSON(json: any): GetSpatialSceneWarehouseResponseDataShellCove {
	return GetSpatialSceneWarehouseResponseDataShellCoveFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataShellCoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataShellCove {
	if (json == null) return json;
	return {
		'colour': json['colour'] ?? undefined,
		'intensity': json['intensity'],
	};
}
export function GetSpatialSceneWarehouseResponseDataShellCoveToJSON(value?: GetSpatialSceneWarehouseResponseDataShellCove | null): any {
	if (value == null) return value;
	return {
		'colour': value.colour,
		'intensity': value.intensity,
	};
}
