import { CreateWorldInteractiveAssetResponseData, CreateWorldInteractiveAssetResponseDataFromJSON, CreateWorldInteractiveAssetResponseDataToJSON } from './CreateWorldInteractiveAssetResponseData.ts';
export interface CreateWorldInteractiveAssetResponse {
	data: CreateWorldInteractiveAssetResponseData;
}
export function CreateWorldInteractiveAssetResponseFromJSON(json: any): CreateWorldInteractiveAssetResponse {
	return CreateWorldInteractiveAssetResponseFromJSONTyped(json, false);
}
export function CreateWorldInteractiveAssetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveAssetResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldInteractiveAssetResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldInteractiveAssetResponseToJSON(value?: CreateWorldInteractiveAssetResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldInteractiveAssetResponseDataToJSON(value.data),
	};
}
