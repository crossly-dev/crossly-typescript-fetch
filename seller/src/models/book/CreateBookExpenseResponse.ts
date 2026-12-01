import { CreateBookExpenseResponseData, CreateBookExpenseResponseDataFromJSON, CreateBookExpenseResponseDataToJSON } from './CreateBookExpenseResponseData.ts';
export interface CreateBookExpenseResponse {
	data: CreateBookExpenseResponseData;
}
export function CreateBookExpenseResponseFromJSON(json: any): CreateBookExpenseResponse {
	return CreateBookExpenseResponseFromJSONTyped(json, false);
}
export function CreateBookExpenseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseResponse {
	if (json == null) return json;
	return {
		'data': CreateBookExpenseResponseDataFromJSON(json['data']),
	};
}
export function CreateBookExpenseResponseToJSON(value?: CreateBookExpenseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBookExpenseResponseDataToJSON(value.data),
	};
}
