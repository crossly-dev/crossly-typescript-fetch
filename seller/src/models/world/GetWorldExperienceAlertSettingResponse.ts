import { GetWorldExperienceAlertSettingResponseData, GetWorldExperienceAlertSettingResponseDataFromJSON, GetWorldExperienceAlertSettingResponseDataToJSON } from './GetWorldExperienceAlertSettingResponseData.ts';
export interface GetWorldExperienceAlertSettingResponse {
	data: GetWorldExperienceAlertSettingResponseData;
}
export function GetWorldExperienceAlertSettingResponseFromJSON(json: any): GetWorldExperienceAlertSettingResponse {
	return GetWorldExperienceAlertSettingResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAlertSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAlertSettingResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceAlertSettingResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceAlertSettingResponseToJSON(value?: GetWorldExperienceAlertSettingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceAlertSettingResponseDataToJSON(value.data),
	};
}
