export interface CreateOfferRespondRequest {
	action: CreateOfferRespondRequestActionEnum;
	/** Required when action is "counter". Your asking price for the set. */
	counterCents?: number;
}
export enum CreateOfferRespondRequestActionEnum {
	Accept = 'accept',
	Decline = 'decline',
	Counter = 'counter'
}
export function CreateOfferRespondRequestFromJSON(json: any): CreateOfferRespondRequest {
	return CreateOfferRespondRequestFromJSONTyped(json, false);
}
export function CreateOfferRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRespondRequest {
	if (json == null) return json;
	return {
		'action': json['action'],
		'counterCents': json['counterCents'] ?? undefined,
	};
}
export function CreateOfferRespondRequestToJSON(value?: CreateOfferRespondRequest | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'counterCents': value.counterCents,
	};
}
