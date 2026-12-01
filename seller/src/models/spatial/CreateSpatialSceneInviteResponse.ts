import { CreateSpatialSceneInviteResponseData, CreateSpatialSceneInviteResponseDataFromJSON, CreateSpatialSceneInviteResponseDataToJSON } from './CreateSpatialSceneInviteResponseData.ts';
export interface CreateSpatialSceneInviteResponse {
	data: CreateSpatialSceneInviteResponseData;
}
export function CreateSpatialSceneInviteResponseFromJSON(json: any): CreateSpatialSceneInviteResponse {
	return CreateSpatialSceneInviteResponseFromJSONTyped(json, false);
}
export function CreateSpatialSceneInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialSceneInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialSceneInviteResponseToJSON(value?: CreateSpatialSceneInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialSceneInviteResponseDataToJSON(value.data),
	};
}
