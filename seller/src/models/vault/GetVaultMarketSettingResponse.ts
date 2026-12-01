import { GetVaultMarketSettingResponseSettings, GetVaultMarketSettingResponseSettingsFromJSON, GetVaultMarketSettingResponseSettingsToJSON } from './GetVaultMarketSettingResponseSettings.ts';
export interface GetVaultMarketSettingResponse {
	settings: GetVaultMarketSettingResponseSettings;
}
export function GetVaultMarketSettingResponseFromJSON(json: any): GetVaultMarketSettingResponse {
	return GetVaultMarketSettingResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSettingResponse {
	if (json == null) return json;
	return {
		'settings': GetVaultMarketSettingResponseSettingsFromJSON(json['settings']),
	};
}
export function GetVaultMarketSettingResponseToJSON(value?: GetVaultMarketSettingResponse | null): any {
	if (value == null) return value;
	return {
		'settings': GetVaultMarketSettingResponseSettingsToJSON(value.settings),
	};
}
