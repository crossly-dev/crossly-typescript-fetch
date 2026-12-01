export interface UpdateBuyerCheckoutControlRequest {
	enabled: boolean;
	dailyLimitCents: number;
	perOrderLimitCents: number;
	maxUnitsPerListingPerDay: number;
}
export function UpdateBuyerCheckoutControlRequestFromJSON(json: any): UpdateBuyerCheckoutControlRequest {
	return UpdateBuyerCheckoutControlRequestFromJSONTyped(json, false);
}
export function UpdateBuyerCheckoutControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCheckoutControlRequest {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'dailyLimitCents': json['dailyLimitCents'],
		'perOrderLimitCents': json['perOrderLimitCents'],
		'maxUnitsPerListingPerDay': json['maxUnitsPerListingPerDay'],
	};
}
export function UpdateBuyerCheckoutControlRequestToJSON(value?: UpdateBuyerCheckoutControlRequest | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'dailyLimitCents': value.dailyLimitCents,
		'perOrderLimitCents': value.perOrderLimitCents,
		'maxUnitsPerListingPerDay': value.maxUnitsPerListingPerDay,
	};
}
