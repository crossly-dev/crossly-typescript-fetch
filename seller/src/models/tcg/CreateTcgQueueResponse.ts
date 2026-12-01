import { CreateTcgQueueResponseData, CreateTcgQueueResponseDataFromJSON, CreateTcgQueueResponseDataToJSON } from './CreateTcgQueueResponseData.ts';
export interface CreateTcgQueueResponse {
	data: CreateTcgQueueResponseData;
}
export function CreateTcgQueueResponseFromJSON(json: any): CreateTcgQueueResponse {
	return CreateTcgQueueResponseFromJSONTyped(json, false);
}
export function CreateTcgQueueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgQueueResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgQueueResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgQueueResponseToJSON(value?: CreateTcgQueueResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgQueueResponseDataToJSON(value.data),
	};
}
