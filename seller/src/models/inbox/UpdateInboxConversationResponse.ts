import { UpdateInboxConversationResponseConversation, UpdateInboxConversationResponseConversationFromJSON, UpdateInboxConversationResponseConversationToJSON } from './UpdateInboxConversationResponseConversation.ts';
export interface UpdateInboxConversationResponse {
	conversation: UpdateInboxConversationResponseConversation;
}
export function UpdateInboxConversationResponseFromJSON(json: any): UpdateInboxConversationResponse {
	return UpdateInboxConversationResponseFromJSONTyped(json, false);
}
export function UpdateInboxConversationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxConversationResponse {
	if (json == null) return json;
	return {
		'conversation': UpdateInboxConversationResponseConversationFromJSON(json['conversation']),
	};
}
export function UpdateInboxConversationResponseToJSON(value?: UpdateInboxConversationResponse | null): any {
	if (value == null) return value;
	return {
		'conversation': UpdateInboxConversationResponseConversationToJSON(value.conversation),
	};
}
