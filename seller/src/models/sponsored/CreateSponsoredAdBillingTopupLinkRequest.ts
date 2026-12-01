export interface CreateSponsoredAdBillingTopupLinkRequest {
	amountCents: number;
	/** Where Checkout returns to (a crossly.net URL or the app scheme); default Ads › Billing. */
	returnUrl?: string;
}
export function CreateSponsoredAdBillingTopupLinkRequestFromJSON(json: any): CreateSponsoredAdBillingTopupLinkRequest {
	return CreateSponsoredAdBillingTopupLinkRequestFromJSONTyped(json, false);
}
export function CreateSponsoredAdBillingTopupLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'returnUrl': json['returnUrl'] ?? undefined,
	};
}
export function CreateSponsoredAdBillingTopupLinkRequestToJSON(value?: CreateSponsoredAdBillingTopupLinkRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'returnUrl': value.returnUrl,
	};
}
