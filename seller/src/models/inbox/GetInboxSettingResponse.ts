import { GetInboxSettingResponseSettings, GetInboxSettingResponseSettingsFromJSON, GetInboxSettingResponseSettingsToJSON } from './GetInboxSettingResponseSettings.ts';
export interface GetInboxSettingResponse {
	settings: GetInboxSettingResponseSettings;
}
export function GetInboxSettingResponseFromJSON(json: any): GetInboxSettingResponse {
	return GetInboxSettingResponseFromJSONTyped(json, false);
}
export function GetInboxSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxSettingResponse {
	if (json == null) return json;
	return {
		'settings': GetInboxSettingResponseSettingsFromJSON(json['settings']),
	};
}
export function GetInboxSettingResponseToJSON(value?: GetInboxSettingResponse | null): any {
	if (value == null) return value;
	return {
		'settings': GetInboxSettingResponseSettingsToJSON(value.settings),
	};
}
