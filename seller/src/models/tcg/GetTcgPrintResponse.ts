import { GetTcgPrintResponseData, GetTcgPrintResponseDataFromJSON, GetTcgPrintResponseDataToJSON } from './GetTcgPrintResponseData.ts';
export interface GetTcgPrintResponse {
	data: GetTcgPrintResponseData;
}
export function GetTcgPrintResponseFromJSON(json: any): GetTcgPrintResponse {
	return GetTcgPrintResponseFromJSONTyped(json, false);
}
export function GetTcgPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgPrintResponse {
	if (json == null) return json;
	return {
		'data': GetTcgPrintResponseDataFromJSON(json['data']),
	};
}
export function GetTcgPrintResponseToJSON(value?: GetTcgPrintResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgPrintResponseDataToJSON(value.data),
	};
}
