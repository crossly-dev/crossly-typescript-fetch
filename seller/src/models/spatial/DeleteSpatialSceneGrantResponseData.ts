export interface DeleteSpatialSceneGrantResponseData {
	removed: boolean;
}
export function DeleteSpatialSceneGrantResponseDataFromJSON(json: any): DeleteSpatialSceneGrantResponseData {
	return DeleteSpatialSceneGrantResponseDataFromJSONTyped(json, false);
}
export function DeleteSpatialSceneGrantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneGrantResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
	};
}
export function DeleteSpatialSceneGrantResponseDataToJSON(value?: DeleteSpatialSceneGrantResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
	};
}
