export interface ListDiscountCodesItemUsage {
	usesTotal: number;
	givenCents: number;
	buyers: number;
}
export function ListDiscountCodesItemUsageFromJSON(json: any): ListDiscountCodesItemUsage {
	return ListDiscountCodesItemUsageFromJSONTyped(json, false);
}
export function ListDiscountCodesItemUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemUsage {
	if (json == null) return json;
	return {
		'usesTotal': json['usesTotal'],
		'givenCents': json['givenCents'],
		'buyers': json['buyers'],
	};
}
export function ListDiscountCodesItemUsageToJSON(value?: ListDiscountCodesItemUsage | null): any {
	if (value == null) return value;
	return {
		'usesTotal': value.usesTotal,
		'givenCents': value.givenCents,
		'buyers': value.buyers,
	};
}
