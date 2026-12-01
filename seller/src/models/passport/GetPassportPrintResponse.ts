import { GetPassportPrintResponseData, GetPassportPrintResponseDataFromJSON, GetPassportPrintResponseDataToJSON } from './GetPassportPrintResponseData.ts';
export interface GetPassportPrintResponse {
	data: GetPassportPrintResponseData;
}
export function GetPassportPrintResponseFromJSON(json: any): GetPassportPrintResponse {
	return GetPassportPrintResponseFromJSONTyped(json, false);
}
export function GetPassportPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportPrintResponse {
	if (json == null) return json;
	return {
		'data': GetPassportPrintResponseDataFromJSON(json['data']),
	};
}
export function GetPassportPrintResponseToJSON(value?: GetPassportPrintResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPassportPrintResponseDataToJSON(value.data),
	};
}
