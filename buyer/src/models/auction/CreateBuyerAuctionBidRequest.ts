export interface CreateBuyerAuctionBidRequest {
	/** Your bid now, in cents. */
	amountCents: number;
	/** Proxy ceiling, in cents. */
	maxBidCents?: number;
	/** A saved card to charge if you win. Never card data. */
	paymentMethodId?: string;
}
export function CreateBuyerAuctionBidRequestFromJSON(json: any): CreateBuyerAuctionBidRequest {
	return CreateBuyerAuctionBidRequestFromJSONTyped(json, false);
}
export function CreateBuyerAuctionBidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionBidRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'maxBidCents': json['maxBidCents'] ?? undefined,
		'paymentMethodId': json['paymentMethodId'] ?? undefined,
	};
}
export function CreateBuyerAuctionBidRequestToJSON(value?: CreateBuyerAuctionBidRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'maxBidCents': value.maxBidCents,
		'paymentMethodId': value.paymentMethodId,
	};
}
