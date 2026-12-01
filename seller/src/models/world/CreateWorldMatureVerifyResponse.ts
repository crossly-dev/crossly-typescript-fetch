import { CreateWorldMatureVerifyResponseData, CreateWorldMatureVerifyResponseDataFromJSON, CreateWorldMatureVerifyResponseDataToJSON } from './CreateWorldMatureVerifyResponseData.ts';
export interface CreateWorldMatureVerifyResponse {
	data: CreateWorldMatureVerifyResponseData;
}
export function CreateWorldMatureVerifyResponseFromJSON(json: any): CreateWorldMatureVerifyResponse {
	return CreateWorldMatureVerifyResponseFromJSONTyped(json, false);
}
export function CreateWorldMatureVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMatureVerifyResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMatureVerifyResponseToJSON(value?: CreateWorldMatureVerifyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMatureVerifyResponseDataToJSON(value.data),
	};
}
