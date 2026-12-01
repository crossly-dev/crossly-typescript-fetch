export interface ListDiscountHoldersItemLimits {
	perBuyerUses?: number | null;
	totalUses?: number | null;
	budgetCents?: number | null;
}
export function ListDiscountHoldersItemLimitsFromJSON(json: any): ListDiscountHoldersItemLimits {
	return ListDiscountHoldersItemLimitsFromJSONTyped(json, false);
}
export function ListDiscountHoldersItemLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItemLimits {
	if (json == null) return json;
	return {
		'perBuyerUses': json['perBuyerUses'] ?? undefined,
		'totalUses': json['totalUses'] ?? undefined,
		'budgetCents': json['budgetCents'] ?? undefined,
	};
}
export function ListDiscountHoldersItemLimitsToJSON(value?: ListDiscountHoldersItemLimits | null): any {
	if (value == null) return value;
	return {
		'perBuyerUses': value.perBuyerUses,
		'totalUses': value.totalUses,
		'budgetCents': value.budgetCents,
	};
}
