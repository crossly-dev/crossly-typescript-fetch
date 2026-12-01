import { CreateWorldExperienceAssetMeshCheckResponseData, CreateWorldExperienceAssetMeshCheckResponseDataFromJSON, CreateWorldExperienceAssetMeshCheckResponseDataToJSON } from './CreateWorldExperienceAssetMeshCheckResponseData.ts';
export interface CreateWorldExperienceAssetMeshCheckResponse {
	data: CreateWorldExperienceAssetMeshCheckResponseData;
}
export function CreateWorldExperienceAssetMeshCheckResponseFromJSON(json: any): CreateWorldExperienceAssetMeshCheckResponse {
	return CreateWorldExperienceAssetMeshCheckResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceAssetMeshCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceAssetMeshCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceAssetMeshCheckResponseToJSON(value?: CreateWorldExperienceAssetMeshCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceAssetMeshCheckResponseDataToJSON(value.data),
	};
}
