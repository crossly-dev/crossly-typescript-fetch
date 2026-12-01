export interface ListIntegrationLinearIssuesItem {
	id: string;
	eventKey: string;
	recordType?: string | null;
	recordId?: string | null;
	state: string;
	title: string;
	linearIssueId?: string | null;
	identifier?: string | null;
	url?: string | null;
	occurrences: number;
	createdAt: string;
	resolvedAt?: string | null;
}
export function ListIntegrationLinearIssuesItemFromJSON(json: any): ListIntegrationLinearIssuesItem {
	return ListIntegrationLinearIssuesItemFromJSONTyped(json, false);
}
export function ListIntegrationLinearIssuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearIssuesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'eventKey': json['eventKey'],
		'recordType': json['recordType'] ?? undefined,
		'recordId': json['recordId'] ?? undefined,
		'state': json['state'],
		'title': json['title'],
		'linearIssueId': json['linearIssueId'] ?? undefined,
		'identifier': json['identifier'] ?? undefined,
		'url': json['url'] ?? undefined,
		'occurrences': json['occurrences'],
		'createdAt': json['createdAt'],
		'resolvedAt': json['resolvedAt'] ?? undefined,
	};
}
export function ListIntegrationLinearIssuesItemToJSON(value?: ListIntegrationLinearIssuesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'eventKey': value.eventKey,
		'recordType': value.recordType,
		'recordId': value.recordId,
		'state': value.state,
		'title': value.title,
		'linearIssueId': value.linearIssueId,
		'identifier': value.identifier,
		'url': value.url,
		'occurrences': value.occurrences,
		'createdAt': value.createdAt,
		'resolvedAt': value.resolvedAt,
	};
}
