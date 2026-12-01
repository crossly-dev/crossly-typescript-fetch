import { exists } from '../../runtime.ts';
export interface CreateWebhookResponse {
	secret?: string | null;
	id: string;
	name?: string | null;
	createdAt: Date;
	description?: string | null;
	storefrontId?: string | null;
	kind: CreateWebhookResponseKindEnum;
	enabled: boolean;
	consecutiveFailures: number;
	lastError?: string | null;
	lastErrorAt?: Date | null;
	events: Array<string>;
	url: string;
	secretRotatedAt?: Date | null;
	lastDeliveryAt?: Date | null;
	oauthAppId?: string | null;
	destination: { [key: string]: any; };
	eventDelivery: boolean;
	hasBotToken: boolean;
	/** json: the custom header NAMES (values are credentials and never leave the api). */
	headerNames: Array<string>;
}
export enum CreateWebhookResponseKindEnum {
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
export function CreateWebhookResponseFromJSON(json: any): CreateWebhookResponse {
	return CreateWebhookResponseFromJSONTyped(json, false);
}
export function CreateWebhookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookResponse {
	if (json == null) return json;
	return {
		'secret': json['secret'] ?? undefined,
		'id': json['id'],
		'name': json['name'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'description': json['description'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'kind': json['kind'],
		'enabled': json['enabled'],
		'consecutiveFailures': json['consecutiveFailures'],
		'lastError': json['lastError'] ?? undefined,
		'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : (json['lastErrorAt'] === null ? null : new Date(json['lastErrorAt'])),
		'events': json['events'],
		'url': json['url'],
		'secretRotatedAt': !exists(json, 'secretRotatedAt') ? undefined : (json['secretRotatedAt'] === null ? null : new Date(json['secretRotatedAt'])),
		'lastDeliveryAt': !exists(json, 'lastDeliveryAt') ? undefined : (json['lastDeliveryAt'] === null ? null : new Date(json['lastDeliveryAt'])),
		'oauthAppId': json['oauthAppId'] ?? undefined,
		'destination': json['destination'],
		'eventDelivery': json['eventDelivery'],
		'hasBotToken': json['hasBotToken'],
		'headerNames': json['headerNames'],
	};
}
export function CreateWebhookResponseToJSON(value?: CreateWebhookResponse | null): any {
	if (value == null) return value;
	return {
		'secret': value.secret,
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'description': value.description,
		'storefrontId': value.storefrontId,
		'kind': value.kind,
		'enabled': value.enabled,
		'consecutiveFailures': value.consecutiveFailures,
		'lastError': value.lastError,
		'lastErrorAt': value.lastErrorAt === undefined ? undefined : (value.lastErrorAt === null ? null : value.lastErrorAt.toISOString()),
		'events': value.events,
		'url': value.url,
		'secretRotatedAt': value.secretRotatedAt === undefined ? undefined : (value.secretRotatedAt === null ? null : value.secretRotatedAt.toISOString()),
		'lastDeliveryAt': value.lastDeliveryAt === undefined ? undefined : (value.lastDeliveryAt === null ? null : value.lastDeliveryAt.toISOString()),
		'oauthAppId': value.oauthAppId,
		'destination': value.destination,
		'eventDelivery': value.eventDelivery,
		'hasBotToken': value.hasBotToken,
		'headerNames': value.headerNames,
	};
}
