export interface UpdateSponsoredAdBillingAutoTopupRequest {
	enabled: boolean;
	thresholdCents?: number;
	amountCents?: number;
}
export function UpdateSponsoredAdBillingAutoTopupRequestFromJSON(json: any): UpdateSponsoredAdBillingAutoTopupRequest {
	return UpdateSponsoredAdBillingAutoTopupRequestFromJSONTyped(json, false);
}
export function UpdateSponsoredAdBillingAutoTopupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBillingAutoTopupRequest {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'thresholdCents': json['thresholdCents'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function UpdateSponsoredAdBillingAutoTopupRequestToJSON(value?: UpdateSponsoredAdBillingAutoTopupRequest | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'thresholdCents': value.thresholdCents,
		'amountCents': value.amountCents,
	};
}
