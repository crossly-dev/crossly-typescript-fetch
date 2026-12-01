import { CreateInboxConversationBulkAiRespondResponseResults, CreateInboxConversationBulkAiRespondResponseResultsFromJSON, CreateInboxConversationBulkAiRespondResponseResultsToJSON } from './CreateInboxConversationBulkAiRespondResponseResults.ts';
export interface CreateInboxConversationBulkAiRespondResponse {
	results: Array<CreateInboxConversationBulkAiRespondResponseResults>;
}
export function CreateInboxConversationBulkAiRespondResponseFromJSON(json: any): CreateInboxConversationBulkAiRespondResponse {
	return CreateInboxConversationBulkAiRespondResponseFromJSONTyped(json, false);
}
export function CreateInboxConversationBulkAiRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkAiRespondResponse {
	if (json == null) return json;
	return {
		'results': ((json['results'] as Array<any>).map(CreateInboxConversationBulkAiRespondResponseResultsFromJSON)),
	};
}
export function CreateInboxConversationBulkAiRespondResponseToJSON(value?: CreateInboxConversationBulkAiRespondResponse | null): any {
	if (value == null) return value;
	return {
		'results': ((value.results as Array<any>).map(CreateInboxConversationBulkAiRespondResponseResultsToJSON)),
	};
}
