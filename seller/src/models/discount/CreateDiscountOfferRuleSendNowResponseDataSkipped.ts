export interface CreateDiscountOfferRuleSendNowResponseDataSkipped {
	listingId: string;
	reason: string;
}
export function CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSON(json: any): CreateDiscountOfferRuleSendNowResponseDataSkipped {
	return CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSONTyped(json, false);
}
export function CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountOfferRuleSendNowResponseDataSkipped {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'reason': json['reason'],
	};
}
export function CreateDiscountOfferRuleSendNowResponseDataSkippedToJSON(value?: CreateDiscountOfferRuleSendNowResponseDataSkipped | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'reason': value.reason,
	};
}
