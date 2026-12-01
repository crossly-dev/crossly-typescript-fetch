export interface CreateSponsoredAdBillingTopupLinkResponseData {
	topupId: string;
	clientSecret?: string | null;
	paymentIntentId?: string;
	url?: string;
	checkoutSessionId?: string;
}
export function CreateSponsoredAdBillingTopupLinkResponseDataFromJSON(json: any): CreateSponsoredAdBillingTopupLinkResponseData {
	return CreateSponsoredAdBillingTopupLinkResponseDataFromJSONTyped(json, false);
}
export function CreateSponsoredAdBillingTopupLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBillingTopupLinkResponseData {
	if (json == null) return json;
	return {
		'topupId': json['topupId'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'paymentIntentId': json['paymentIntentId'] ?? undefined,
		'url': json['url'] ?? undefined,
		'checkoutSessionId': json['checkoutSessionId'] ?? undefined,
	};
}
export function CreateSponsoredAdBillingTopupLinkResponseDataToJSON(value?: CreateSponsoredAdBillingTopupLinkResponseData | null): any {
	if (value == null) return value;
	return {
		'topupId': value.topupId,
		'clientSecret': value.clientSecret,
		'paymentIntentId': value.paymentIntentId,
		'url': value.url,
		'checkoutSessionId': value.checkoutSessionId,
	};
}
