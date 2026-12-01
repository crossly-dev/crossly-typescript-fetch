export interface CreateDiscountCodeRequestRulesFixedPriceSet {
	qty: number;
	priceCents: number;
}
export function CreateDiscountCodeRequestRulesFixedPriceSetFromJSON(json: any): CreateDiscountCodeRequestRulesFixedPriceSet {
	return CreateDiscountCodeRequestRulesFixedPriceSetFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesFixedPriceSetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesFixedPriceSet {
	if (json == null) return json;
	return {
		'qty': json['qty'],
		'priceCents': json['priceCents'],
	};
}
export function CreateDiscountCodeRequestRulesFixedPriceSetToJSON(value?: CreateDiscountCodeRequestRulesFixedPriceSet | null): any {
	if (value == null) return value;
	return {
		'qty': value.qty,
		'priceCents': value.priceCents,
	};
}
