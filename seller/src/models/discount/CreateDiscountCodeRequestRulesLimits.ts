import { exists } from '../../runtime.ts';
import { CreateDiscountCodeRequestRulesLimitsRegions, CreateDiscountCodeRequestRulesLimitsRegionsFromJSON, CreateDiscountCodeRequestRulesLimitsRegionsToJSON } from './CreateDiscountCodeRequestRulesLimitsRegions.ts';
export interface CreateDiscountCodeRequestRulesLimits {
	totalUses?: number | null;
	usesPerBuyer?: number | null;
	usesPerDay?: number | null;
	/** Total $ the code may give away, across every order. */
	budgetCents?: number | null;
	onePerOrder?: boolean;
	regions?: CreateDiscountCodeRequestRulesLimitsRegions;
}
export function CreateDiscountCodeRequestRulesLimitsFromJSON(json: any): CreateDiscountCodeRequestRulesLimits {
	return CreateDiscountCodeRequestRulesLimitsFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesLimits {
	if (json == null) return json;
	return {
		'totalUses': json['totalUses'] ?? undefined,
		'usesPerBuyer': json['usesPerBuyer'] ?? undefined,
		'usesPerDay': json['usesPerDay'] ?? undefined,
		'budgetCents': json['budgetCents'] ?? undefined,
		'onePerOrder': json['onePerOrder'] ?? undefined,
		'regions': !exists(json, 'regions') ? undefined : CreateDiscountCodeRequestRulesLimitsRegionsFromJSON(json['regions']),
	};
}
export function CreateDiscountCodeRequestRulesLimitsToJSON(value?: CreateDiscountCodeRequestRulesLimits | null): any {
	if (value == null) return value;
	return {
		'totalUses': value.totalUses,
		'usesPerBuyer': value.usesPerBuyer,
		'usesPerDay': value.usesPerDay,
		'budgetCents': value.budgetCents,
		'onePerOrder': value.onePerOrder,
		'regions': CreateDiscountCodeRequestRulesLimitsRegionsToJSON(value.regions),
	};
}
