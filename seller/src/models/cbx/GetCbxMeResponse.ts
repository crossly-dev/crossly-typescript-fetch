import { GetCbxMeResponseData, GetCbxMeResponseDataFromJSON, GetCbxMeResponseDataToJSON } from './GetCbxMeResponseData.ts';
export interface GetCbxMeResponse {
	data: GetCbxMeResponseData;
}
export function GetCbxMeResponseFromJSON(json: any): GetCbxMeResponse {
	return GetCbxMeResponseFromJSONTyped(json, false);
}
export function GetCbxMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxMeResponse {
	if (json == null) return json;
	return {
		'data': GetCbxMeResponseDataFromJSON(json['data']),
	};
}
export function GetCbxMeResponseToJSON(value?: GetCbxMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxMeResponseDataToJSON(value.data),
	};
}
