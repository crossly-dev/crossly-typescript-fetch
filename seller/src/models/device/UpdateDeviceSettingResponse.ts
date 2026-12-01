import { GetDeviceSettingResponseDataSettings, GetDeviceSettingResponseDataSettingsFromJSON, GetDeviceSettingResponseDataSettingsToJSON } from './GetDeviceSettingResponseDataSettings.ts';
export interface UpdateDeviceSettingResponse {
	data: GetDeviceSettingResponseDataSettings;
}
export function UpdateDeviceSettingResponseFromJSON(json: any): UpdateDeviceSettingResponse {
	return UpdateDeviceSettingResponseFromJSONTyped(json, false);
}
export function UpdateDeviceSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceSettingResponse {
	if (json == null) return json;
	return {
		'data': GetDeviceSettingResponseDataSettingsFromJSON(json['data']),
	};
}
export function UpdateDeviceSettingResponseToJSON(value?: UpdateDeviceSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeviceSettingResponseDataSettingsToJSON(value.data),
	};
}
