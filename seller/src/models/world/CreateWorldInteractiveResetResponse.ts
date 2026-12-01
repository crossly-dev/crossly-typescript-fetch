import { CreateWorldInteractiveResetResponseData, CreateWorldInteractiveResetResponseDataFromJSON, CreateWorldInteractiveResetResponseDataToJSON } from './CreateWorldInteractiveResetResponseData.ts';
export interface CreateWorldInteractiveResetResponse {
	data: CreateWorldInteractiveResetResponseData;
}
export function CreateWorldInteractiveResetResponseFromJSON(json: any): CreateWorldInteractiveResetResponse {
	return CreateWorldInteractiveResetResponseFromJSONTyped(json, false);
}
export function CreateWorldInteractiveResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveResetResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldInteractiveResetResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldInteractiveResetResponseToJSON(value?: CreateWorldInteractiveResetResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldInteractiveResetResponseDataToJSON(value.data),
	};
}
