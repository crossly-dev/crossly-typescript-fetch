export interface CreateInboxConversationBulkAiRespondResponseResults {
	conversationId: string;
	ok: boolean;
	suggestion?: string | null;
	error?: string | null;
}
export function CreateInboxConversationBulkAiRespondResponseResultsFromJSON(json: any): CreateInboxConversationBulkAiRespondResponseResults {
	return CreateInboxConversationBulkAiRespondResponseResultsFromJSONTyped(json, false);
}
export function CreateInboxConversationBulkAiRespondResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkAiRespondResponseResults {
	if (json == null) return json;
	return {
		'conversationId': json['conversationId'],
		'ok': json['ok'],
		'suggestion': json['suggestion'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function CreateInboxConversationBulkAiRespondResponseResultsToJSON(value?: CreateInboxConversationBulkAiRespondResponseResults | null): any {
	if (value == null) return value;
	return {
		'conversationId': value.conversationId,
		'ok': value.ok,
		'suggestion': value.suggestion,
		'error': value.error,
	};
}
