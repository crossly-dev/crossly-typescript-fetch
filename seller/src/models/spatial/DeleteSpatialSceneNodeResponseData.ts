export interface DeleteSpatialSceneNodeResponseData {
	removed: number;
}
export function DeleteSpatialSceneNodeResponseDataFromJSON(json: any): DeleteSpatialSceneNodeResponseData {
	return DeleteSpatialSceneNodeResponseDataFromJSONTyped(json, false);
}
export function DeleteSpatialSceneNodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
	};
}
export function DeleteSpatialSceneNodeResponseDataToJSON(value?: DeleteSpatialSceneNodeResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
	};
}
