export interface TextChatFilter {
	textChat?: boolean | null;
	filter?: TextChatFilterFilterEnum;
}
export enum TextChatFilterFilterEnum {
	Standard = 'standard',
	Strict = 'strict'
}
export function TextChatFilterFromJSON(json: any): TextChatFilter {
	return TextChatFilterFromJSONTyped(json, false);
}
export function TextChatFilterFromJSONTyped(json: any, ignoreDiscriminator: boolean): TextChatFilter {
	if (json == null) return json;
	return {
		'textChat': json['textChat'] ?? undefined,
		'filter': json['filter'] ?? undefined,
	};
}
export function TextChatFilterToJSON(value?: TextChatFilter | null): any {
	if (value == null) return value;
	return {
		'textChat': value.textChat,
		'filter': value.filter,
	};
}
