export interface CreateBuyerOfferRespondResponseData {
	/** accepted | declined | countered. */
	status: string;
	/** Accepted: you can now pay for it (48 hours). */
	redeemable?: boolean | null;
	/** Countered: the id of YOUR new offer, now waiting on the seller. */
	offerId?: string | null;
}
export function CreateBuyerOfferRespondResponseDataFromJSON(json: any): CreateBuyerOfferRespondResponseData {
	return CreateBuyerOfferRespondResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerOfferRespondResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRespondResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'redeemable': json['redeemable'] ?? undefined,
		'offerId': json['offerId'] ?? undefined,
	};
}
export function CreateBuyerOfferRespondResponseDataToJSON(value?: CreateBuyerOfferRespondResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'redeemable': value.redeemable,
		'offerId': value.offerId,
	};
}
