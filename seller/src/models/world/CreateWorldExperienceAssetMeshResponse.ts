import { CreateWorldExperienceAssetMeshResponseData, CreateWorldExperienceAssetMeshResponseDataFromJSON, CreateWorldExperienceAssetMeshResponseDataToJSON } from './CreateWorldExperienceAssetMeshResponseData.ts';
export interface CreateWorldExperienceAssetMeshResponse {
	data: CreateWorldExperienceAssetMeshResponseData;
}
export function CreateWorldExperienceAssetMeshResponseFromJSON(json: any): CreateWorldExperienceAssetMeshResponse {
	return CreateWorldExperienceAssetMeshResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceAssetMeshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceAssetMeshResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceAssetMeshResponseToJSON(value?: CreateWorldExperienceAssetMeshResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceAssetMeshResponseDataToJSON(value.data),
	};
}
