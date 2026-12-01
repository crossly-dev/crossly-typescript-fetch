export interface CreateInboxOfferRequest {
	action: CreateInboxOfferRequestActionEnum;
	counterAmount?: number;
}
export enum CreateInboxOfferRequestActionEnum {
	Accept = 'accept',
	Decline = 'decline',
	Counter = 'counter'
}
export function CreateInboxOfferRequestFromJSON(json: any): CreateInboxOfferRequest {
	return CreateInboxOfferRequestFromJSONTyped(json, false);
}
export function CreateInboxOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxOfferRequest {
	if (json == null) return json;
	return {
		'action': json['action'],
		'counterAmount': json['counterAmount'] ?? undefined,
	};
}
export function CreateInboxOfferRequestToJSON(value?: CreateInboxOfferRequest | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'counterAmount': value.counterAmount,
	};
}
