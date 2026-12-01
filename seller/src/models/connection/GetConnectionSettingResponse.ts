import { GetConnectionSettingResponseData, GetConnectionSettingResponseDataFromJSON, GetConnectionSettingResponseDataToJSON } from './GetConnectionSettingResponseData.ts';
export interface GetConnectionSettingResponse {
	data: GetConnectionSettingResponseData;
}
export function GetConnectionSettingResponseFromJSON(json: any): GetConnectionSettingResponse {
	return GetConnectionSettingResponseFromJSONTyped(json, false);
}
export function GetConnectionSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionSettingResponse {
	if (json == null) return json;
	return {
		'data': GetConnectionSettingResponseDataFromJSON(json['data']),
	};
}
export function GetConnectionSettingResponseToJSON(value?: GetConnectionSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetConnectionSettingResponseDataToJSON(value.data),
	};
}
