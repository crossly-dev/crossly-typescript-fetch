export interface GetWorldExperienceChatSettingResponseData {
	textChat: boolean;
	filter: GetWorldExperienceChatSettingResponseDataFilterEnum;
}
export enum GetWorldExperienceChatSettingResponseDataFilterEnum {
	Standard = 'standard',
	Strict = 'strict'
}
export function GetWorldExperienceChatSettingResponseDataFromJSON(json: any): GetWorldExperienceChatSettingResponseData {
	return GetWorldExperienceChatSettingResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceChatSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceChatSettingResponseData {
	if (json == null) return json;
	return {
		'textChat': json['textChat'],
		'filter': json['filter'],
	};
}
export function GetWorldExperienceChatSettingResponseDataToJSON(value?: GetWorldExperienceChatSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'textChat': value.textChat,
		'filter': value.filter,
	};
}
