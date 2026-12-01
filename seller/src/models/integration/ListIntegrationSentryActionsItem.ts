export interface ListIntegrationSentryActionsItem {
	id: string;
	resource: string;
	action: string;
	status: string;
	alertTitle?: string | null;
	alertUrl?: string | null;
	result?: { [key: string]: any; } | null;
	createdAt: string;
	finishedAt?: string | null;
}
export function ListIntegrationSentryActionsItemFromJSON(json: any): ListIntegrationSentryActionsItem {
	return ListIntegrationSentryActionsItemFromJSONTyped(json, false);
}
export function ListIntegrationSentryActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSentryActionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'resource': json['resource'],
		'action': json['action'],
		'status': json['status'],
		'alertTitle': json['alertTitle'] ?? undefined,
		'alertUrl': json['alertUrl'] ?? undefined,
		'result': json['result'] ?? undefined,
		'createdAt': json['createdAt'],
		'finishedAt': json['finishedAt'] ?? undefined,
	};
}
export function ListIntegrationSentryActionsItemToJSON(value?: ListIntegrationSentryActionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'resource': value.resource,
		'action': value.action,
		'status': value.status,
		'alertTitle': value.alertTitle,
		'alertUrl': value.alertUrl,
		'result': value.result,
		'createdAt': value.createdAt,
		'finishedAt': value.finishedAt,
	};
}
