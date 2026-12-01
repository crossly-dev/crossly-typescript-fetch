export interface ListDiscountCodesItemRulesValue {
	percentBps?: number | null;
	amountCents?: number | null;
	/** The most one order can get off, whatever the % says. */
	maxDiscountCents?: number | null;
	rounding: ListDiscountCodesItemRulesValueRoundingEnum;
}
export enum ListDiscountCodesItemRulesValueRoundingEnum {
	None = 'none',
	DownDollar = 'down_dollar',
	NearestDollar = 'nearest_dollar'
}
export function ListDiscountCodesItemRulesValueFromJSON(json: any): ListDiscountCodesItemRulesValue {
	return ListDiscountCodesItemRulesValueFromJSONTyped(json, false);
}
export function ListDiscountCodesItemRulesValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesValue {
	if (json == null) return json;
	return {
		'percentBps': json['percentBps'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'maxDiscountCents': json['maxDiscountCents'] ?? undefined,
		'rounding': json['rounding'],
	};
}
export function ListDiscountCodesItemRulesValueToJSON(value?: ListDiscountCodesItemRulesValue | null): any {
	if (value == null) return value;
	return {
		'percentBps': value.percentBps,
		'amountCents': value.amountCents,
		'maxDiscountCents': value.maxDiscountCents,
		'rounding': value.rounding,
	};
}
