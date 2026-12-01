export interface CreateBuyerCheckoutResponse {
	listingSlug: string;
	quantity: number;
	totalCents: number;
	currency: string;
	chargeCurrency: string;
	chargeAmountMinor: number;
	paymentStatus: string;
	paymentIntentId?: string | null;
	orderId?: string | null;
}
export function CreateBuyerCheckoutResponseFromJSON(json: any): CreateBuyerCheckoutResponse {
	return CreateBuyerCheckoutResponseFromJSONTyped(json, false);
}
export function CreateBuyerCheckoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutResponse {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'quantity': json['quantity'],
		'totalCents': json['totalCents'],
		'currency': json['currency'],
		'chargeCurrency': json['chargeCurrency'],
		'chargeAmountMinor': json['chargeAmountMinor'],
		'paymentStatus': json['paymentStatus'],
		'paymentIntentId': json['paymentIntentId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
	};
}
export function CreateBuyerCheckoutResponseToJSON(value?: CreateBuyerCheckoutResponse | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'quantity': value.quantity,
		'totalCents': value.totalCents,
		'currency': value.currency,
		'chargeCurrency': value.chargeCurrency,
		'chargeAmountMinor': value.chargeAmountMinor,
		'paymentStatus': value.paymentStatus,
		'paymentIntentId': value.paymentIntentId,
		'orderId': value.orderId,
	};
}
