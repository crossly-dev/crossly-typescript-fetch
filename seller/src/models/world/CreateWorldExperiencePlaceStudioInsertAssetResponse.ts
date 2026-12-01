import { CreateWorldExperiencePlaceStudioInsertAssetResponseData, CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON, CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON } from './CreateWorldExperiencePlaceStudioInsertAssetResponseData.ts';
export interface CreateWorldExperiencePlaceStudioInsertAssetResponse {
	data: CreateWorldExperiencePlaceStudioInsertAssetResponseData;
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetResponse {
	return CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON(value.data),
	};
}
