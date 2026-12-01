import { CreateBuyerConversationJoinResponseData, CreateBuyerConversationJoinResponseDataFromJSON, CreateBuyerConversationJoinResponseDataToJSON } from './CreateBuyerConversationJoinResponseData.ts';
export interface CreateBuyerConversationJoinResponse {
	data: CreateBuyerConversationJoinResponseData;
}
export function CreateBuyerConversationJoinResponseFromJSON(json: any): CreateBuyerConversationJoinResponse {
	return CreateBuyerConversationJoinResponseFromJSONTyped(json, false);
}
export function CreateBuyerConversationJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerConversationJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerConversationJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerConversationJoinResponseToJSON(value?: CreateBuyerConversationJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerConversationJoinResponseDataToJSON(value.data),
	};
}
