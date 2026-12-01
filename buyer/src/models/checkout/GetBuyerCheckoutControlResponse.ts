export interface GetBuyerCheckoutControlResponse {
	patId: string;
	enabled: boolean;
	dailyLimitCents: number;
	perOrderLimitCents: number;
	maxUnitsPerListingPerDay: number;
}
export function GetBuyerCheckoutControlResponseFromJSON(json: any): GetBuyerCheckoutControlResponse {
	return GetBuyerCheckoutControlResponseFromJSONTyped(json, false);
}
export function GetBuyerCheckoutControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCheckoutControlResponse {
	if (json == null) return json;
	return {
		'patId': json['patId'],
		'enabled': json['enabled'],
		'dailyLimitCents': json['dailyLimitCents'],
		'perOrderLimitCents': json['perOrderLimitCents'],
		'maxUnitsPerListingPerDay': json['maxUnitsPerListingPerDay'],
	};
}
export function GetBuyerCheckoutControlResponseToJSON(value?: GetBuyerCheckoutControlResponse | null): any {
	if (value == null) return value;
	return {
		'patId': value.patId,
		'enabled': value.enabled,
		'dailyLimitCents': value.dailyLimitCents,
		'perOrderLimitCents': value.perOrderLimitCents,
		'maxUnitsPerListingPerDay': value.maxUnitsPerListingPerDay,
	};
}
