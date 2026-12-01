import { CreateSpatialSceneGrantResponseData, CreateSpatialSceneGrantResponseDataFromJSON, CreateSpatialSceneGrantResponseDataToJSON } from './CreateSpatialSceneGrantResponseData.ts';
export interface CreateSpatialSceneGrantResponse {
	data: CreateSpatialSceneGrantResponseData;
}
export function CreateSpatialSceneGrantResponseFromJSON(json: any): CreateSpatialSceneGrantResponse {
	return CreateSpatialSceneGrantResponseFromJSONTyped(json, false);
}
export function CreateSpatialSceneGrantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneGrantResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialSceneGrantResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialSceneGrantResponseToJSON(value?: CreateSpatialSceneGrantResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialSceneGrantResponseDataToJSON(value.data),
	};
}
