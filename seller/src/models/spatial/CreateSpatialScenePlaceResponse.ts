import { CreateSpatialScenePlaceResponseData, CreateSpatialScenePlaceResponseDataFromJSON, CreateSpatialScenePlaceResponseDataToJSON } from './CreateSpatialScenePlaceResponseData.ts';
export interface CreateSpatialScenePlaceResponse {
	data: CreateSpatialScenePlaceResponseData;
}
export function CreateSpatialScenePlaceResponseFromJSON(json: any): CreateSpatialScenePlaceResponse {
	return CreateSpatialScenePlaceResponseFromJSONTyped(json, false);
}
export function CreateSpatialScenePlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialScenePlaceResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialScenePlaceResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialScenePlaceResponseToJSON(value?: CreateSpatialScenePlaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialScenePlaceResponseDataToJSON(value.data),
	};
}
