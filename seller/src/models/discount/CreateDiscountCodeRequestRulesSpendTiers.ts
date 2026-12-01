export interface CreateDiscountCodeRequestRulesSpendTiers {
	minSubtotalCents: number;
	offCents: number;
}
export function CreateDiscountCodeRequestRulesSpendTiersFromJSON(json: any): CreateDiscountCodeRequestRulesSpendTiers {
	return CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesSpendTiers {
	if (json == null) return json;
	return {
		'minSubtotalCents': json['minSubtotalCents'],
		'offCents': json['offCents'],
	};
}
export function CreateDiscountCodeRequestRulesSpendTiersToJSON(value?: CreateDiscountCodeRequestRulesSpendTiers | null): any {
	if (value == null) return value;
	return {
		'minSubtotalCents': value.minSubtotalCents,
		'offCents': value.offCents,
	};
}
