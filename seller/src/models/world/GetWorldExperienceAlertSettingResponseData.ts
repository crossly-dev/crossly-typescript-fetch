import { GetWorldExperienceAlertSettingResponseDataRules, GetWorldExperienceAlertSettingResponseDataRulesFromJSON, GetWorldExperienceAlertSettingResponseDataRulesToJSON } from './GetWorldExperienceAlertSettingResponseDataRules.ts';
export interface GetWorldExperienceAlertSettingResponseData {
	quietStart?: number | null;
	quietEnd?: number | null;
	utcOffsetMin: number;
	rules: Array<GetWorldExperienceAlertSettingResponseDataRules>;
}
export function GetWorldExperienceAlertSettingResponseDataFromJSON(json: any): GetWorldExperienceAlertSettingResponseData {
	return GetWorldExperienceAlertSettingResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceAlertSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAlertSettingResponseData {
	if (json == null) return json;
	return {
		'quietStart': json['quietStart'] ?? undefined,
		'quietEnd': json['quietEnd'] ?? undefined,
		'utcOffsetMin': json['utcOffsetMin'],
		'rules': ((json['rules'] as Array<any>).map(GetWorldExperienceAlertSettingResponseDataRulesFromJSON)),
	};
}
export function GetWorldExperienceAlertSettingResponseDataToJSON(value?: GetWorldExperienceAlertSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'quietStart': value.quietStart,
		'quietEnd': value.quietEnd,
		'utcOffsetMin': value.utcOffsetMin,
		'rules': ((value.rules as Array<any>).map(GetWorldExperienceAlertSettingResponseDataRulesToJSON)),
	};
}
