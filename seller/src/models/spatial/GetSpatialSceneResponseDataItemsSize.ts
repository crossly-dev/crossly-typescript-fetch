/** Real dimensions when the catalog knows them. Else the profile default. */
export interface GetSpatialSceneResponseDataItemsSize {
	x: number;
	y: number;
	z: number;
}
export function GetSpatialSceneResponseDataItemsSizeFromJSON(json: any): GetSpatialSceneResponseDataItemsSize {
	return GetSpatialSceneResponseDataItemsSizeFromJSONTyped(json, false);
}
export function GetSpatialSceneResponseDataItemsSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataItemsSize {
	if (json == null) return json;
	return {
		'x': json['x'],
		'y': json['y'],
		'z': json['z'],
	};
}
export function GetSpatialSceneResponseDataItemsSizeToJSON(value?: GetSpatialSceneResponseDataItemsSize | null): any {
	if (value == null) return value;
	return {
		'x': value.x,
		'y': value.y,
		'z': value.z,
	};
}
