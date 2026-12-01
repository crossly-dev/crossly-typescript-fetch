export interface CreateBuyerConversationJoinResponseData {
	conversationId: string;
}
export function CreateBuyerConversationJoinResponseDataFromJSON(json: any): CreateBuyerConversationJoinResponseData {
	return CreateBuyerConversationJoinResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerConversationJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerConversationJoinResponseData {
	if (json == null) return json;
	return {
		'conversationId': json['conversationId'],
	};
}
export function CreateBuyerConversationJoinResponseDataToJSON(value?: CreateBuyerConversationJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'conversationId': value.conversationId,
	};
}
