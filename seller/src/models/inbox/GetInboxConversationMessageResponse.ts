import { GetInboxConversationMessageResponseMessages, GetInboxConversationMessageResponseMessagesFromJSON, GetInboxConversationMessageResponseMessagesToJSON } from './GetInboxConversationMessageResponseMessages.ts';
export interface GetInboxConversationMessageResponse {
	messages: Array<GetInboxConversationMessageResponseMessages>;
}
export function GetInboxConversationMessageResponseFromJSON(json: any): GetInboxConversationMessageResponse {
	return GetInboxConversationMessageResponseFromJSONTyped(json, false);
}
export function GetInboxConversationMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxConversationMessageResponse {
	if (json == null) return json;
	return {
		'messages': ((json['messages'] as Array<any>).map(GetInboxConversationMessageResponseMessagesFromJSON)),
	};
}
export function GetInboxConversationMessageResponseToJSON(value?: GetInboxConversationMessageResponse | null): any {
	if (value == null) return value;
	return {
		'messages': ((value.messages as Array<any>).map(GetInboxConversationMessageResponseMessagesToJSON)),
	};
}
