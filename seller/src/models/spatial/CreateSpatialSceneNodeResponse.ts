import { CreateSpatialSceneNodeResponseData, CreateSpatialSceneNodeResponseDataFromJSON, CreateSpatialSceneNodeResponseDataToJSON } from './CreateSpatialSceneNodeResponseData.ts';
export interface CreateSpatialSceneNodeResponse {
	data: CreateSpatialSceneNodeResponseData;
}
export function CreateSpatialSceneNodeResponseFromJSON(json: any): CreateSpatialSceneNodeResponse {
	return CreateSpatialSceneNodeResponseFromJSONTyped(json, false);
}
export function CreateSpatialSceneNodeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialSceneNodeResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialSceneNodeResponseToJSON(value?: CreateSpatialSceneNodeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialSceneNodeResponseDataToJSON(value.data),
	};
}
