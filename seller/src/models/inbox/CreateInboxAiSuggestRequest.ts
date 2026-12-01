export interface CreateInboxAiSuggestRequest {
	conversationId: string;
}
export function CreateInboxAiSuggestRequestFromJSON(json: any): CreateInboxAiSuggestRequest {
	return CreateInboxAiSuggestRequestFromJSONTyped(json, false);
}
export function CreateInboxAiSuggestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxAiSuggestRequest {
	if (json == null) return json;
	return {
		'conversationId': json['conversationId'],
	};
}
export function CreateInboxAiSuggestRequestToJSON(value?: CreateInboxAiSuggestRequest | null): any {
	if (value == null) return value;
	return {
		'conversationId': value.conversationId,
	};
}
