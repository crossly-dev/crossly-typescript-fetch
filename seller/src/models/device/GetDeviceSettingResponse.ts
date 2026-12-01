import { GetDeviceSettingResponseData, GetDeviceSettingResponseDataFromJSON, GetDeviceSettingResponseDataToJSON } from './GetDeviceSettingResponseData.ts';
export interface GetDeviceSettingResponse {
	data: GetDeviceSettingResponseData;
}
export function GetDeviceSettingResponseFromJSON(json: any): GetDeviceSettingResponse {
	return GetDeviceSettingResponseFromJSONTyped(json, false);
}
export function GetDeviceSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponse {
	if (json == null) return json;
	return {
		'data': GetDeviceSettingResponseDataFromJSON(json['data']),
	};
}
export function GetDeviceSettingResponseToJSON(value?: GetDeviceSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeviceSettingResponseDataToJSON(value.data),
	};
}
