export interface UpdateSpatialSceneWindowResponseData {
	picks: Array<string>;
}
export function UpdateSpatialSceneWindowResponseDataFromJSON(json: any): UpdateSpatialSceneWindowResponseData {
	return UpdateSpatialSceneWindowResponseDataFromJSONTyped(json, false);
}
export function UpdateSpatialSceneWindowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneWindowResponseData {
	if (json == null) return json;
	return {
		'picks': json['picks'],
	};
}
export function UpdateSpatialSceneWindowResponseDataToJSON(value?: UpdateSpatialSceneWindowResponseData | null): any {
	if (value == null) return value;
	return {
		'picks': value.picks,
	};
}
