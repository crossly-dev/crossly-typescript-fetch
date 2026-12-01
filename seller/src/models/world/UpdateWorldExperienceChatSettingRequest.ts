export interface UpdateWorldExperienceChatSettingRequest {
	textChat?: boolean;
	filter?: UpdateWorldExperienceChatSettingRequestFilterEnum;
}
export enum UpdateWorldExperienceChatSettingRequestFilterEnum {
	Standard = 'standard',
	Strict = 'strict'
}
export function UpdateWorldExperienceChatSettingRequestFromJSON(json: any): UpdateWorldExperienceChatSettingRequest {
	return UpdateWorldExperienceChatSettingRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceChatSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceChatSettingRequest {
	if (json == null) return json;
	return {
		'textChat': json['textChat'] ?? undefined,
		'filter': json['filter'] ?? undefined,
	};
}
export function UpdateWorldExperienceChatSettingRequestToJSON(value?: UpdateWorldExperienceChatSettingRequest | null): any {
	if (value == null) return value;
	return {
		'textChat': value.textChat,
		'filter': value.filter,
	};
}
