import { ListDiscountCodesItemRulesLimitsRegions, ListDiscountCodesItemRulesLimitsRegionsFromJSON, ListDiscountCodesItemRulesLimitsRegionsToJSON } from './ListDiscountCodesItemRulesLimitsRegions.ts';
export interface ListDiscountCodesItemRulesLimits {
	totalUses?: number | null;
	usesPerBuyer?: number | null;
	usesPerDay?: number | null;
	/** Total $ the code may give away, across every order. */
	budgetCents?: number | null;
	onePerOrder: boolean;
	regions: ListDiscountCodesItemRulesLimitsRegions;
}
export function ListDiscountCodesItemRulesLimitsFromJSON(json: any): ListDiscountCodesItemRulesLimits {
	return ListDiscountCodesItemRulesLimitsFromJSONTyped(json, false);
}
export function ListDiscountCodesItemRulesLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesLimits {
	if (json == null) return json;
	return {
		'totalUses': json['totalUses'] ?? undefined,
		'usesPerBuyer': json['usesPerBuyer'] ?? undefined,
		'usesPerDay': json['usesPerDay'] ?? undefined,
		'budgetCents': json['budgetCents'] ?? undefined,
		'onePerOrder': json['onePerOrder'],
		'regions': ListDiscountCodesItemRulesLimitsRegionsFromJSON(json['regions']),
	};
}
export function ListDiscountCodesItemRulesLimitsToJSON(value?: ListDiscountCodesItemRulesLimits | null): any {
	if (value == null) return value;
	return {
		'totalUses': value.totalUses,
		'usesPerBuyer': value.usesPerBuyer,
		'usesPerDay': value.usesPerDay,
		'budgetCents': value.budgetCents,
		'onePerOrder': value.onePerOrder,
		'regions': ListDiscountCodesItemRulesLimitsRegionsToJSON(value.regions),
	};
}
