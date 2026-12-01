export interface GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
	enabled: boolean;
	thresholdCents: number;
	amountCents: number;
	lastError?: string | null;
	failedAt?: string | null;
}
export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
	return GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCashAutoTopup {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'thresholdCents': json['thresholdCents'],
		'amountCents': json['amountCents'],
		'lastError': json['lastError'] ?? undefined,
		'failedAt': json['failedAt'] ?? undefined,
	};
}
export function GetSponsoredAdBillingResponseDataFundsCashAutoTopupToJSON(value?: GetSponsoredAdBillingResponseDataFundsCashAutoTopup | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'thresholdCents': value.thresholdCents,
		'amountCents': value.amountCents,
		'lastError': value.lastError,
		'failedAt': value.failedAt,
	};
}
