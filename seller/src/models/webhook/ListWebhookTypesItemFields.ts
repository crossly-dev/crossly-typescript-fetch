export interface ListWebhookTypesItemFields {
	key: ListWebhookTypesItemFieldsKeyEnum;
	label: string;
	/** Stored encrypted (destination_secret_enc) and never echoed back. */
	secret?: boolean | null;
	required: boolean;
	placeholder?: string | null;
	/** One line under the field: where to find the value. */
	hint?: string | null;
}
export enum ListWebhookTypesItemFieldsKeyEnum {
	Username = 'username',
	Channel = 'channel',
	Url = 'url',
	ChatId = 'chatId',
	BotToken = 'botToken'
}
export function ListWebhookTypesItemFieldsFromJSON(json: any): ListWebhookTypesItemFields {
	return ListWebhookTypesItemFieldsFromJSONTyped(json, false);
}
export function ListWebhookTypesItemFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookTypesItemFields {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'secret': json['secret'] ?? undefined,
		'required': json['required'],
		'placeholder': json['placeholder'] ?? undefined,
		'hint': json['hint'] ?? undefined,
	};
}
export function ListWebhookTypesItemFieldsToJSON(value?: ListWebhookTypesItemFields | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'secret': value.secret,
		'required': value.required,
		'placeholder': value.placeholder,
		'hint': value.hint,
	};
}
