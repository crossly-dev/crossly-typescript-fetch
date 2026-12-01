export interface CreateInboxConversationBulkAiRespondRequest {
	conversationIds: Array<string>;
	mode: CreateInboxConversationBulkAiRespondRequestModeEnum;
}
export enum CreateInboxConversationBulkAiRespondRequestModeEnum {
	Draft = 'draft',
	Send = 'send'
}
export function CreateInboxConversationBulkAiRespondRequestFromJSON(json: any): CreateInboxConversationBulkAiRespondRequest {
	return CreateInboxConversationBulkAiRespondRequestFromJSONTyped(json, false);
}
export function CreateInboxConversationBulkAiRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkAiRespondRequest {
	if (json == null) return json;
	return {
		'conversationIds': json['conversationIds'],
		'mode': json['mode'],
	};
}
export function CreateInboxConversationBulkAiRespondRequestToJSON(value?: CreateInboxConversationBulkAiRespondRequest | null): any {
	if (value == null) return value;
	return {
		'conversationIds': value.conversationIds,
		'mode': value.mode,
	};
}
