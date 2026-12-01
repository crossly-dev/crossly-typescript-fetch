export interface CreateIntegrationLinearIssueRequest {
	recordType: CreateIntegrationLinearIssueRequestRecordTypeEnum;
	recordId: string;
	title?: string;
	description?: string;
	priority?: number;
	teamId?: string;
}
export enum CreateIntegrationLinearIssueRequestRecordTypeEnum {
	Connection = 'connection',
	Listing = 'listing',
	Workflow = 'workflow',
	Order = 'order',
	InventoryItem = 'inventory_item'
}
export function CreateIntegrationLinearIssueRequestFromJSON(json: any): CreateIntegrationLinearIssueRequest {
	return CreateIntegrationLinearIssueRequestFromJSONTyped(json, false);
}
export function CreateIntegrationLinearIssueRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationLinearIssueRequest {
	if (json == null) return json;
	return {
		'recordType': json['recordType'],
		'recordId': json['recordId'],
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'priority': json['priority'] ?? undefined,
		'teamId': json['teamId'] ?? undefined,
	};
}
export function CreateIntegrationLinearIssueRequestToJSON(value?: CreateIntegrationLinearIssueRequest | null): any {
	if (value == null) return value;
	return {
		'recordType': value.recordType,
		'recordId': value.recordId,
		'title': value.title,
		'description': value.description,
		'priority': value.priority,
		'teamId': value.teamId,
	};
}
