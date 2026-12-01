import { exists } from '../../runtime.ts';
import { GetWebhookDeliveryResponseRequest, GetWebhookDeliveryResponseRequestFromJSON, GetWebhookDeliveryResponseRequestToJSON } from './GetWebhookDeliveryResponseRequest.ts';
import { GetWebhookDeliveryResponseResponse, GetWebhookDeliveryResponseResponseFromJSON, GetWebhookDeliveryResponseResponseToJSON } from './GetWebhookDeliveryResponseResponse.ts';
export interface GetWebhookDeliveryResponse {
	request: GetWebhookDeliveryResponseRequest;
	response: GetWebhookDeliveryResponseResponse;
	id: string;
	createdAt: Date;
	userId: string;
	status: string;
	deliveredAt?: Date | null;
	lastError?: string | null;
	attempts: number;
	lastAttemptAt?: Date | null;
	eventId: string;
	responseBody?: string | null;
	webhookId: string;
	eventName: string;
	lastStatusCode?: number | null;
	durationMs?: number | null;
	redeliveryOf?: string | null;
}
export function GetWebhookDeliveryResponseFromJSON(json: any): GetWebhookDeliveryResponse {
	return GetWebhookDeliveryResponseFromJSONTyped(json, false);
}
export function GetWebhookDeliveryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWebhookDeliveryResponse {
	if (json == null) return json;
	return {
		'request': GetWebhookDeliveryResponseRequestFromJSON(json['request']),
		'response': GetWebhookDeliveryResponseResponseFromJSON(json['response']),
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'status': json['status'],
		'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
		'lastError': json['lastError'] ?? undefined,
		'attempts': json['attempts'],
		'lastAttemptAt': !exists(json, 'lastAttemptAt') ? undefined : (json['lastAttemptAt'] === null ? null : new Date(json['lastAttemptAt'])),
		'eventId': json['eventId'],
		'responseBody': json['responseBody'] ?? undefined,
		'webhookId': json['webhookId'],
		'eventName': json['eventName'],
		'lastStatusCode': json['lastStatusCode'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
		'redeliveryOf': json['redeliveryOf'] ?? undefined,
	};
}
export function GetWebhookDeliveryResponseToJSON(value?: GetWebhookDeliveryResponse | null): any {
	if (value == null) return value;
	return {
		'request': GetWebhookDeliveryResponseRequestToJSON(value.request),
		'response': GetWebhookDeliveryResponseResponseToJSON(value.response),
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
		'lastError': value.lastError,
		'attempts': value.attempts,
		'lastAttemptAt': value.lastAttemptAt === undefined ? undefined : (value.lastAttemptAt === null ? null : value.lastAttemptAt.toISOString()),
		'eventId': value.eventId,
		'responseBody': value.responseBody,
		'webhookId': value.webhookId,
		'eventName': value.eventName,
		'lastStatusCode': value.lastStatusCode,
		'durationMs': value.durationMs,
		'redeliveryOf': value.redeliveryOf,
	};
}
