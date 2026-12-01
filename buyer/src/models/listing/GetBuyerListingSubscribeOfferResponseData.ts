export interface GetBuyerListingSubscribeOfferResponseData {
	discountBps: number;
	intervals: Array<number>;
	priceCents: number;
	subscribePriceCents: number;
}
export function GetBuyerListingSubscribeOfferResponseDataFromJSON(json: any): GetBuyerListingSubscribeOfferResponseData {
	return GetBuyerListingSubscribeOfferResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingSubscribeOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingSubscribeOfferResponseData {
	if (json == null) return json;
	return {
		'discountBps': json['discountBps'],
		'intervals': json['intervals'],
		'priceCents': json['priceCents'],
		'subscribePriceCents': json['subscribePriceCents'],
	};
}
export function GetBuyerListingSubscribeOfferResponseDataToJSON(value?: GetBuyerListingSubscribeOfferResponseData | null): any {
	if (value == null) return value;
	return {
		'discountBps': value.discountBps,
		'intervals': value.intervals,
		'priceCents': value.priceCents,
		'subscribePriceCents': value.subscribePriceCents,
	};
}
