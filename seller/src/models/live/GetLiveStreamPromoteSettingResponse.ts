import { GetLiveStreamPromoteSettingResponseData, GetLiveStreamPromoteSettingResponseDataFromJSON, GetLiveStreamPromoteSettingResponseDataToJSON } from './GetLiveStreamPromoteSettingResponseData.ts';
export interface GetLiveStreamPromoteSettingResponse {
	data: GetLiveStreamPromoteSettingResponseData;
}
export function GetLiveStreamPromoteSettingResponseFromJSON(json: any): GetLiveStreamPromoteSettingResponse {
	return GetLiveStreamPromoteSettingResponseFromJSONTyped(json, false);
}
export function GetLiveStreamPromoteSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteSettingResponse {
	if (json == null) return json;
	return {
		'data': GetLiveStreamPromoteSettingResponseDataFromJSON(json['data']),
	};
}
export function GetLiveStreamPromoteSettingResponseToJSON(value?: GetLiveStreamPromoteSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveStreamPromoteSettingResponseDataToJSON(value.data),
	};
}
