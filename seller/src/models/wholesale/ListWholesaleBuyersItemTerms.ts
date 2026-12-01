export interface ListWholesaleBuyersItemTerms {
	netDays: number;
	creditLimitCents?: number | null;
	discountPercentBps: number;
	active: boolean;
}
export function ListWholesaleBuyersItemTermsFromJSON(json: any): ListWholesaleBuyersItemTerms {
	return ListWholesaleBuyersItemTermsFromJSONTyped(json, false);
}
export function ListWholesaleBuyersItemTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItemTerms {
	if (json == null) return json;
	return {
		'netDays': json['netDays'],
		'creditLimitCents': json['creditLimitCents'] ?? undefined,
		'discountPercentBps': json['discountPercentBps'],
		'active': json['active'],
	};
}
export function ListWholesaleBuyersItemTermsToJSON(value?: ListWholesaleBuyersItemTerms | null): any {
	if (value == null) return value;
	return {
		'netDays': value.netDays,
		'creditLimitCents': value.creditLimitCents,
		'discountPercentBps': value.discountPercentBps,
		'active': value.active,
	};
}
