import { exists } from '../../runtime.ts';
import { CreatePromoRuleRequestConditionsEligible, CreatePromoRuleRequestConditionsEligibleFromJSON, CreatePromoRuleRequestConditionsEligibleToJSON } from './CreatePromoRuleRequestConditionsEligible.ts';
export interface CreatePromoRuleRequestConditions {
	/** Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum. */
	minItems?: number;
	/** Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum. */
	minSubtotalCents?: number;
	eligible?: CreatePromoRuleRequestConditionsEligible;
}
export function CreatePromoRuleRequestConditionsFromJSON(json: any): CreatePromoRuleRequestConditions {
	return CreatePromoRuleRequestConditionsFromJSONTyped(json, false);
}
export function CreatePromoRuleRequestConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequestConditions {
	if (json == null) return json;
	return {
		'minItems': json['minItems'] ?? undefined,
		'minSubtotalCents': json['minSubtotalCents'] ?? undefined,
		'eligible': !exists(json, 'eligible') ? undefined : CreatePromoRuleRequestConditionsEligibleFromJSON(json['eligible']),
	};
}
export function CreatePromoRuleRequestConditionsToJSON(value?: CreatePromoRuleRequestConditions | null): any {
	if (value == null) return value;
	return {
		'minItems': value.minItems,
		'minSubtotalCents': value.minSubtotalCents,
		'eligible': CreatePromoRuleRequestConditionsEligibleToJSON(value.eligible),
	};
}
