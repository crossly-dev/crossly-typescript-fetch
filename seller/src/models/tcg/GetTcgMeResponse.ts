import { GetTcgMeResponseData, GetTcgMeResponseDataFromJSON, GetTcgMeResponseDataToJSON } from './GetTcgMeResponseData.ts';
export interface GetTcgMeResponse {
	data: GetTcgMeResponseData;
}
export function GetTcgMeResponseFromJSON(json: any): GetTcgMeResponse {
	return GetTcgMeResponseFromJSONTyped(json, false);
}
export function GetTcgMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMeResponse {
	if (json == null) return json;
	return {
		'data': GetTcgMeResponseDataFromJSON(json['data']),
	};
}
export function GetTcgMeResponseToJSON(value?: GetTcgMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgMeResponseDataToJSON(value.data),
	};
}
