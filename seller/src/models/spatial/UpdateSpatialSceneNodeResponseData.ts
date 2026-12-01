import { CreateSpatialSceneNodeResponseDataTransform, CreateSpatialSceneNodeResponseDataTransformFromJSON, CreateSpatialSceneNodeResponseDataTransformToJSON } from './CreateSpatialSceneNodeResponseDataTransform.ts';
export interface UpdateSpatialSceneNodeResponseData {
	id: string;
	transform: CreateSpatialSceneNodeResponseDataTransform;
}
export function UpdateSpatialSceneNodeResponseDataFromJSON(json: any): UpdateSpatialSceneNodeResponseData {
	return UpdateSpatialSceneNodeResponseDataFromJSONTyped(json, false);
}
export function UpdateSpatialSceneNodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneNodeResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'transform': CreateSpatialSceneNodeResponseDataTransformFromJSON(json['transform']),
	};
}
export function UpdateSpatialSceneNodeResponseDataToJSON(value?: UpdateSpatialSceneNodeResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'transform': CreateSpatialSceneNodeResponseDataTransformToJSON(value.transform),
	};
}
