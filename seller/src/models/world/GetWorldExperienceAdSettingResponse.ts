import { GetWorldExperienceAdSettingResponseSettings, GetWorldExperienceAdSettingResponseSettingsFromJSON, GetWorldExperienceAdSettingResponseSettingsToJSON } from './GetWorldExperienceAdSettingResponseSettings.ts';
export interface GetWorldExperienceAdSettingResponse {
	settings: GetWorldExperienceAdSettingResponseSettings;
}
export function GetWorldExperienceAdSettingResponseFromJSON(json: any): GetWorldExperienceAdSettingResponse {
	return GetWorldExperienceAdSettingResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAdSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdSettingResponse {
	if (json == null) return json;
	return {
		'settings': GetWorldExperienceAdSettingResponseSettingsFromJSON(json['settings']),
	};
}
export function GetWorldExperienceAdSettingResponseToJSON(value?: GetWorldExperienceAdSettingResponse | null): any {
	if (value == null) return value;
	return {
		'settings': GetWorldExperienceAdSettingResponseSettingsToJSON(value.settings),
	};
}
