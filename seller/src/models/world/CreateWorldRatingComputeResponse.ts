import { CreateWorldRatingComputeResponseData, CreateWorldRatingComputeResponseDataFromJSON, CreateWorldRatingComputeResponseDataToJSON } from './CreateWorldRatingComputeResponseData.ts';
export interface CreateWorldRatingComputeResponse {
	data: CreateWorldRatingComputeResponseData;
}
export function CreateWorldRatingComputeResponseFromJSON(json: any): CreateWorldRatingComputeResponse {
	return CreateWorldRatingComputeResponseFromJSONTyped(json, false);
}
export function CreateWorldRatingComputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldRatingComputeResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldRatingComputeResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldRatingComputeResponseToJSON(value?: CreateWorldRatingComputeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldRatingComputeResponseDataToJSON(value.data),
	};
}
