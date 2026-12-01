import { ListIntegrationLinearIssuesItem, ListIntegrationLinearIssuesItemFromJSON, ListIntegrationLinearIssuesItemToJSON } from './ListIntegrationLinearIssuesItem.ts';
export interface CreateIntegrationLinearIssueResponse {
	issue: ListIntegrationLinearIssuesItem;
}
export function CreateIntegrationLinearIssueResponseFromJSON(json: any): CreateIntegrationLinearIssueResponse {
	return CreateIntegrationLinearIssueResponseFromJSONTyped(json, false);
}
export function CreateIntegrationLinearIssueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationLinearIssueResponse {
	if (json == null) return json;
	return {
		'issue': ListIntegrationLinearIssuesItemFromJSON(json['issue']),
	};
}
export function CreateIntegrationLinearIssueResponseToJSON(value?: CreateIntegrationLinearIssueResponse | null): any {
	if (value == null) return value;
	return {
		'issue': ListIntegrationLinearIssuesItemToJSON(value.issue),
	};
}
