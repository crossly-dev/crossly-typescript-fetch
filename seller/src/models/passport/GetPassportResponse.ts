import { GetPassportResponseData, GetPassportResponseDataFromJSON, GetPassportResponseDataToJSON } from './GetPassportResponseData.ts';
export interface GetPassportResponse {
	data: GetPassportResponseData;
}
export function GetPassportResponseFromJSON(json: any): GetPassportResponse {
	return GetPassportResponseFromJSONTyped(json, false);
}
export function GetPassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponse {
	if (json == null) return json;
	return {
		'data': GetPassportResponseDataFromJSON(json['data']),
	};
}
export function GetPassportResponseToJSON(value?: GetPassportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPassportResponseDataToJSON(value.data),
	};
}
