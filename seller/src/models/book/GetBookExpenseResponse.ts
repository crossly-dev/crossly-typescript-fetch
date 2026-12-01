import { GetBookExpenseResponseData, GetBookExpenseResponseDataFromJSON, GetBookExpenseResponseDataToJSON } from './GetBookExpenseResponseData.ts';
export interface GetBookExpenseResponse {
	data: GetBookExpenseResponseData;
}
export function GetBookExpenseResponseFromJSON(json: any): GetBookExpenseResponse {
	return GetBookExpenseResponseFromJSONTyped(json, false);
}
export function GetBookExpenseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponse {
	if (json == null) return json;
	return {
		'data': GetBookExpenseResponseDataFromJSON(json['data']),
	};
}
export function GetBookExpenseResponseToJSON(value?: GetBookExpenseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookExpenseResponseDataToJSON(value.data),
	};
}
