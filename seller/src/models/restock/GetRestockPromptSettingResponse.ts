export interface GetRestockPromptSettingResponse {
	autoRepublish: boolean;
}
export function GetRestockPromptSettingResponseFromJSON(json: any): GetRestockPromptSettingResponse {
	return GetRestockPromptSettingResponseFromJSONTyped(json, false);
}
export function GetRestockPromptSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockPromptSettingResponse {
	if (json == null) return json;
	return {
		'autoRepublish': json['autoRepublish'],
	};
}
export function GetRestockPromptSettingResponseToJSON(value?: GetRestockPromptSettingResponse | null): any {
	if (value == null) return value;
	return {
		'autoRepublish': value.autoRepublish,
	};
}
