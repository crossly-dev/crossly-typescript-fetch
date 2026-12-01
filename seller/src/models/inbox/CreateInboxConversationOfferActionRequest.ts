export interface CreateInboxConversationOfferActionRequest {
	action: CreateInboxConversationOfferActionRequestActionEnum;
	counterAmount?: any | null;
}
export enum CreateInboxConversationOfferActionRequestActionEnum {
	Accept = 'accept',
	Decline = 'decline',
	Counter = 'counter'
}
export function CreateInboxConversationOfferActionRequestFromJSON(json: any): CreateInboxConversationOfferActionRequest {
	return CreateInboxConversationOfferActionRequestFromJSONTyped(json, false);
}
export function CreateInboxConversationOfferActionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationOfferActionRequest {
	if (json == null) return json;
	return {
		'action': json['action'],
		'counterAmount': json['counterAmount'] ?? undefined,
	};
}
export function CreateInboxConversationOfferActionRequestToJSON(value?: CreateInboxConversationOfferActionRequest | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'counterAmount': value.counterAmount,
	};
}
