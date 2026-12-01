import { exists } from '../../runtime.ts';
export interface ListCrmIntegrationLogsItem {
	id: string;
	customerHandle: string;
	status: string;
	externalId?: string | null;
	errorMessage?: string | null;
	retryCount: number;
	requestPayload?: string | null;
	responseBody?: string | null;
	sentAt?: Date | null;
	createdAt: Date;
}
export function ListCrmIntegrationLogsItemFromJSON(json: any): ListCrmIntegrationLogsItem {
	return ListCrmIntegrationLogsItemFromJSONTyped(json, false);
}
export function ListCrmIntegrationLogsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationLogsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'customerHandle': json['customerHandle'],
		'status': json['status'],
		'externalId': json['externalId'] ?? undefined,
		'errorMessage': json['errorMessage'] ?? undefined,
		'retryCount': json['retryCount'],
		'requestPayload': json['requestPayload'] ?? undefined,
		'responseBody': json['responseBody'] ?? undefined,
		'sentAt': !exists(json, 'sentAt') ? undefined : (json['sentAt'] === null ? null : new Date(json['sentAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListCrmIntegrationLogsItemToJSON(value?: ListCrmIntegrationLogsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'customerHandle': value.customerHandle,
		'status': value.status,
		'externalId': value.externalId,
		'errorMessage': value.errorMessage,
		'retryCount': value.retryCount,
		'requestPayload': value.requestPayload,
		'responseBody': value.responseBody,
		'sentAt': value.sentAt === undefined ? undefined : (value.sentAt === null ? null : value.sentAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
