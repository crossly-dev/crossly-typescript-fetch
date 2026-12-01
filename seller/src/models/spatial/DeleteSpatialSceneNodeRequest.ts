export interface DeleteSpatialSceneNodeRequest {
	nodeIds: Array<string>;
}
export function DeleteSpatialSceneNodeRequestFromJSON(json: any): DeleteSpatialSceneNodeRequest {
	return DeleteSpatialSceneNodeRequestFromJSONTyped(json, false);
}
export function DeleteSpatialSceneNodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteSpatialSceneNodeRequest {
	if (json == null) return json;
	return {
		'nodeIds': json['nodeIds'],
	};
}
export function DeleteSpatialSceneNodeRequestToJSON(value?: DeleteSpatialSceneNodeRequest | null): any {
	if (value == null) return value;
	return {
		'nodeIds': value.nodeIds,
	};
}
