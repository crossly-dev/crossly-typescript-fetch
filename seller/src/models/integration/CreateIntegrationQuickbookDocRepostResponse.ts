import { ListIntegrationQuickbookDocsItem, ListIntegrationQuickbookDocsItemFromJSON, ListIntegrationQuickbookDocsItemToJSON } from './ListIntegrationQuickbookDocsItem.ts';
export interface CreateIntegrationQuickbookDocRepostResponse {
	data: ListIntegrationQuickbookDocsItem;
}
export function CreateIntegrationQuickbookDocRepostResponseFromJSON(json: any): CreateIntegrationQuickbookDocRepostResponse {
	return CreateIntegrationQuickbookDocRepostResponseFromJSONTyped(json, false);
}
export function CreateIntegrationQuickbookDocRepostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookDocRepostResponse {
	if (json == null) return json;
	return {
		'data': ListIntegrationQuickbookDocsItemFromJSON(json['data']),
	};
}
export function CreateIntegrationQuickbookDocRepostResponseToJSON(value?: CreateIntegrationQuickbookDocRepostResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListIntegrationQuickbookDocsItemToJSON(value.data),
	};
}
