import { GetLiveSettingResponseData, GetLiveSettingResponseDataFromJSON, GetLiveSettingResponseDataToJSON } from './GetLiveSettingResponseData.ts';
export interface GetLiveSettingResponse {
	data: GetLiveSettingResponseData;
}
export function GetLiveSettingResponseFromJSON(json: any): GetLiveSettingResponse {
	return GetLiveSettingResponseFromJSONTyped(json, false);
}
export function GetLiveSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponse {
	if (json == null) return json;
	return {
		'data': GetLiveSettingResponseDataFromJSON(json['data']),
	};
}
export function GetLiveSettingResponseToJSON(value?: GetLiveSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveSettingResponseDataToJSON(value.data),
	};
}
