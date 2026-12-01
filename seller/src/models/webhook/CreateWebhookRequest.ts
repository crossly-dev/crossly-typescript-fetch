export interface CreateWebhookRequest {
	kind?: CreateWebhookRequestKindEnum;
	url?: string;
	botToken?: string;
	chatId?: string;
	channel?: string;
	/** json only: extra request headers (e.g. Authorization) sent with notify.* calls and http.request credentials. */
	headers?: { [key: string]: any; };
	events?: Array<string>;
	description?: string;
	name?: string;
	/** false = automation only (selectable by notify.* steps, hears no events). */
	eventDelivery?: boolean;
}
export enum CreateWebhookRequestKindEnum {
	Json = 'json',
	Teams = 'teams',
	Discord = 'discord',
	Slack = 'slack',
	Telegram = 'telegram',
	GoogleChat = 'google_chat',
	Mattermost = 'mattermost',
	Basecamp = 'basecamp',
	Zapier = 'zapier'
}
export function CreateWebhookRequestFromJSON(json: any): CreateWebhookRequest {
	return CreateWebhookRequestFromJSONTyped(json, false);
}
export function CreateWebhookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'] ?? undefined,
		'url': json['url'] ?? undefined,
		'botToken': json['botToken'] ?? undefined,
		'chatId': json['chatId'] ?? undefined,
		'channel': json['channel'] ?? undefined,
		'headers': json['headers'] ?? undefined,
		'events': json['events'] ?? undefined,
		'description': json['description'] ?? undefined,
		'name': json['name'] ?? undefined,
		'eventDelivery': json['eventDelivery'] ?? undefined,
	};
}
export function CreateWebhookRequestToJSON(value?: CreateWebhookRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'url': value.url,
		'botToken': value.botToken,
		'chatId': value.chatId,
		'channel': value.channel,
		'headers': value.headers,
		'events': value.events,
		'description': value.description,
		'name': value.name,
		'eventDelivery': value.eventDelivery,
	};
}
