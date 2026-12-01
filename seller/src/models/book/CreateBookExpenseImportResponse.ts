import { CreateBookExpenseImportResponseData, CreateBookExpenseImportResponseDataFromJSON, CreateBookExpenseImportResponseDataToJSON } from './CreateBookExpenseImportResponseData.ts';
export interface CreateBookExpenseImportResponse {
	data: CreateBookExpenseImportResponseData;
}
export function CreateBookExpenseImportResponseFromJSON(json: any): CreateBookExpenseImportResponse {
	return CreateBookExpenseImportResponseFromJSONTyped(json, false);
}
export function CreateBookExpenseImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponse {
	if (json == null) return json;
	return {
		'data': CreateBookExpenseImportResponseDataFromJSON(json['data']),
	};
}
export function CreateBookExpenseImportResponseToJSON(value?: CreateBookExpenseImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBookExpenseImportResponseDataToJSON(value.data),
	};
}
