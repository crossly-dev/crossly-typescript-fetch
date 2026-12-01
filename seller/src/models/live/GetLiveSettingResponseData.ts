import { GetLiveSettingResponseDataSettings, GetLiveSettingResponseDataSettingsFromJSON, GetLiveSettingResponseDataSettingsToJSON } from './GetLiveSettingResponseDataSettings.ts';
export interface GetLiveSettingResponseData {
	storefrontId?: string | null;
	settings: GetLiveSettingResponseDataSettings;
}
export function GetLiveSettingResponseDataFromJSON(json: any): GetLiveSettingResponseData {
	return GetLiveSettingResponseDataFromJSONTyped(json, false);
}
export function GetLiveSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponseData {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'settings': GetLiveSettingResponseDataSettingsFromJSON(json['settings']),
	};
}
export function GetLiveSettingResponseDataToJSON(value?: GetLiveSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'settings': GetLiveSettingResponseDataSettingsToJSON(value.settings),
	};
}
