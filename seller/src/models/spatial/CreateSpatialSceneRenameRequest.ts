export interface CreateSpatialSceneRenameRequest {
	name: string;
}
export function CreateSpatialSceneRenameRequestFromJSON(json: any): CreateSpatialSceneRenameRequest {
	return CreateSpatialSceneRenameRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneRenameRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneRenameRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function CreateSpatialSceneRenameRequestToJSON(value?: CreateSpatialSceneRenameRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
