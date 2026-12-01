import { CreateVideoRequestAnswerResponseData, CreateVideoRequestAnswerResponseDataFromJSON, CreateVideoRequestAnswerResponseDataToJSON } from './CreateVideoRequestAnswerResponseData.ts';
export interface CreateVideoRequestAnswerResponse {
	data: CreateVideoRequestAnswerResponseData;
}
export function CreateVideoRequestAnswerResponseFromJSON(json: any): CreateVideoRequestAnswerResponse {
	return CreateVideoRequestAnswerResponseFromJSONTyped(json, false);
}
export function CreateVideoRequestAnswerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerResponse {
	if (json == null) return json;
	return {
		'data': CreateVideoRequestAnswerResponseDataFromJSON(json['data']),
	};
}
export function CreateVideoRequestAnswerResponseToJSON(value?: CreateVideoRequestAnswerResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVideoRequestAnswerResponseDataToJSON(value.data),
	};
}
