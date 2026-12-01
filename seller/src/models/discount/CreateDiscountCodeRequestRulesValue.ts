export interface CreateDiscountCodeRequestRulesValue {
	percentBps?: number | null;
	amountCents?: number | null;
	/** The most one order can get off, whatever the % says. */
	maxDiscountCents?: number | null;
	rounding?: CreateDiscountCodeRequestRulesValueRoundingEnum;
}
export enum CreateDiscountCodeRequestRulesValueRoundingEnum {
	None = 'none',
	DownDollar = 'down_dollar',
	NearestDollar = 'nearest_dollar'
}
export function CreateDiscountCodeRequestRulesValueFromJSON(json: any): CreateDiscountCodeRequestRulesValue {
	return CreateDiscountCodeRequestRulesValueFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesValue {
	if (json == null) return json;
	return {
		'percentBps': json['percentBps'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'maxDiscountCents': json['maxDiscountCents'] ?? undefined,
		'rounding': json['rounding'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesValueToJSON(value?: CreateDiscountCodeRequestRulesValue | null): any {
	if (value == null) return value;
	return {
		'percentBps': value.percentBps,
		'amountCents': value.amountCents,
		'maxDiscountCents': value.maxDiscountCents,
		'rounding': value.rounding,
	};
}
