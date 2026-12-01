export interface CreateBuyerAuctionPayResponseData {
	paid: boolean;
	/** Stripe PaymentIntent client secret — confirm it with Stripe on the buyer's device. */
	clientSecret?: string | null;
	paymentIntentId?: string | null;
	amountCents?: number | null;
}
export function CreateBuyerAuctionPayResponseDataFromJSON(json: any): CreateBuyerAuctionPayResponseData {
	return CreateBuyerAuctionPayResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerAuctionPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionPayResponseData {
	if (json == null) return json;
	return {
		'paid': json['paid'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'paymentIntentId': json['paymentIntentId'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function CreateBuyerAuctionPayResponseDataToJSON(value?: CreateBuyerAuctionPayResponseData | null): any {
	if (value == null) return value;
	return {
		'paid': value.paid,
		'clientSecret': value.clientSecret,
		'paymentIntentId': value.paymentIntentId,
		'amountCents': value.amountCents,
	};
}
