export interface UpdateWholesaleBuyerTermRequest {
	netDays: number;
	creditLimitCents?: number | null;
	discountPercentBps?: number;
	active?: boolean;
}
export function UpdateWholesaleBuyerTermRequestFromJSON(json: any): UpdateWholesaleBuyerTermRequest {
	return UpdateWholesaleBuyerTermRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleBuyerTermRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleBuyerTermRequest {
	if (json == null) return json;
	return {
		'netDays': json['netDays'],
		'creditLimitCents': json['creditLimitCents'] ?? undefined,
		'discountPercentBps': json['discountPercentBps'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function UpdateWholesaleBuyerTermRequestToJSON(value?: UpdateWholesaleBuyerTermRequest | null): any {
	if (value == null) return value;
	return {
		'netDays': value.netDays,
		'creditLimitCents': value.creditLimitCents,
		'discountPercentBps': value.discountPercentBps,
		'active': value.active,
	};
}
