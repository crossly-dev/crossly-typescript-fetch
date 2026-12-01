import { exists } from '../../runtime.ts';
import { CreateAutomaticDiscountRequestExclusions, CreateAutomaticDiscountRequestExclusionsFromJSON, CreateAutomaticDiscountRequestExclusionsToJSON } from '../automatic/CreateAutomaticDiscountRequestExclusions.ts';
import { CreateAutomaticDiscountRequestStacking, CreateAutomaticDiscountRequestStackingFromJSON, CreateAutomaticDiscountRequestStackingToJSON } from '../automatic/CreateAutomaticDiscountRequestStacking.ts';
import { CreateDiscountCodeRequestRulesBxgy, CreateDiscountCodeRequestRulesBxgyFromJSON, CreateDiscountCodeRequestRulesBxgyToJSON } from './CreateDiscountCodeRequestRulesBxgy.ts';
import { CreateDiscountCodeRequestRulesChannelsItem, CreateDiscountCodeRequestRulesChannelsItemFromJSON, CreateDiscountCodeRequestRulesChannelsItemToJSON } from './CreateDiscountCodeRequestRulesChannelsItem.ts';
import { CreateDiscountCodeRequestRulesDisplay, CreateDiscountCodeRequestRulesDisplayFromJSON, CreateDiscountCodeRequestRulesDisplayToJSON } from './CreateDiscountCodeRequestRulesDisplay.ts';
import { CreateDiscountCodeRequestRulesFixedPriceSet, CreateDiscountCodeRequestRulesFixedPriceSetFromJSON, CreateDiscountCodeRequestRulesFixedPriceSetToJSON } from './CreateDiscountCodeRequestRulesFixedPriceSet.ts';
import { CreateDiscountCodeRequestRulesLimits, CreateDiscountCodeRequestRulesLimitsFromJSON, CreateDiscountCodeRequestRulesLimitsToJSON } from './CreateDiscountCodeRequestRulesLimits.ts';
import { CreateDiscountCodeRequestRulesRequirements, CreateDiscountCodeRequestRulesRequirementsFromJSON, CreateDiscountCodeRequestRulesRequirementsToJSON } from './CreateDiscountCodeRequestRulesRequirements.ts';
import { CreateDiscountCodeRequestRulesSchedule, CreateDiscountCodeRequestRulesScheduleFromJSON, CreateDiscountCodeRequestRulesScheduleToJSON } from './CreateDiscountCodeRequestRulesSchedule.ts';
import { CreateDiscountCodeRequestRulesSpendTiers, CreateDiscountCodeRequestRulesSpendTiersFromJSON, CreateDiscountCodeRequestRulesSpendTiersToJSON } from './CreateDiscountCodeRequestRulesSpendTiers.ts';
import { CreateDiscountCodeRequestRulesValue, CreateDiscountCodeRequestRulesValueFromJSON, CreateDiscountCodeRequestRulesValueToJSON } from './CreateDiscountCodeRequestRulesValue.ts';
import { CreatePromoRuleRequestConditionsEligible, CreatePromoRuleRequestConditionsEligibleFromJSON, CreatePromoRuleRequestConditionsEligibleToJSON } from '../promo/CreatePromoRuleRequestConditionsEligible.ts';
export interface CreateDiscountCodeRequestRules {
	value?: CreateDiscountCodeRequestRulesValue;
	bxgy?: CreateDiscountCodeRequestRulesBxgy | null;
	spendTiers?: Array<CreateDiscountCodeRequestRulesSpendTiers>;
	fixedPriceSet?: CreateDiscountCodeRequestRulesFixedPriceSet | null;
	requirements?: CreateDiscountCodeRequestRulesRequirements;
	appliesTo?: CreatePromoRuleRequestConditionsEligible;
	exclusions?: CreateAutomaticDiscountRequestExclusions;
	limits?: CreateDiscountCodeRequestRulesLimits;
	schedule?: CreateDiscountCodeRequestRulesSchedule;
	stacking?: CreateAutomaticDiscountRequestStacking;
	delivery?: CreateDiscountCodeRequestRulesDeliveryEnum;
	channels?: Array<CreateDiscountCodeRequestRulesChannelsItem>;
	display?: CreateDiscountCodeRequestRulesDisplay;
}
export enum CreateDiscountCodeRequestRulesDeliveryEnum {
	Code = 'code',
	AutoApply = 'auto_apply',
	UniqueBulk = 'unique_bulk'
}
export function CreateDiscountCodeRequestRulesFromJSON(json: any): CreateDiscountCodeRequestRules {
	return CreateDiscountCodeRequestRulesFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRules {
	if (json == null) return json;
	return {
		'value': !exists(json, 'value') ? undefined : CreateDiscountCodeRequestRulesValueFromJSON(json['value']),
		'bxgy': !exists(json, 'bxgy') ? undefined : CreateDiscountCodeRequestRulesBxgyFromJSON(json['bxgy']),
		'spendTiers': !exists(json, 'spendTiers') ? undefined : ((json['spendTiers'] as Array<any>).map(CreateDiscountCodeRequestRulesSpendTiersFromJSON)),
		'fixedPriceSet': !exists(json, 'fixedPriceSet') ? undefined : CreateDiscountCodeRequestRulesFixedPriceSetFromJSON(json['fixedPriceSet']),
		'requirements': !exists(json, 'requirements') ? undefined : CreateDiscountCodeRequestRulesRequirementsFromJSON(json['requirements']),
		'appliesTo': !exists(json, 'appliesTo') ? undefined : CreatePromoRuleRequestConditionsEligibleFromJSON(json['appliesTo']),
		'exclusions': !exists(json, 'exclusions') ? undefined : CreateAutomaticDiscountRequestExclusionsFromJSON(json['exclusions']),
		'limits': !exists(json, 'limits') ? undefined : CreateDiscountCodeRequestRulesLimitsFromJSON(json['limits']),
		'schedule': !exists(json, 'schedule') ? undefined : CreateDiscountCodeRequestRulesScheduleFromJSON(json['schedule']),
		'stacking': !exists(json, 'stacking') ? undefined : CreateAutomaticDiscountRequestStackingFromJSON(json['stacking']),
		'delivery': json['delivery'] ?? undefined,
		'channels': !exists(json, 'channels') ? undefined : ((json['channels'] as Array<any>).map(CreateDiscountCodeRequestRulesChannelsItemFromJSON)),
		'display': !exists(json, 'display') ? undefined : CreateDiscountCodeRequestRulesDisplayFromJSON(json['display']),
	};
}
export function CreateDiscountCodeRequestRulesToJSON(value?: CreateDiscountCodeRequestRules | null): any {
	if (value == null) return value;
	return {
		'value': CreateDiscountCodeRequestRulesValueToJSON(value.value),
		'bxgy': CreateDiscountCodeRequestRulesBxgyToJSON(value.bxgy),
		'spendTiers': value.spendTiers === undefined ? undefined : ((value.spendTiers as Array<any>).map(CreateDiscountCodeRequestRulesSpendTiersToJSON)),
		'fixedPriceSet': CreateDiscountCodeRequestRulesFixedPriceSetToJSON(value.fixedPriceSet),
		'requirements': CreateDiscountCodeRequestRulesRequirementsToJSON(value.requirements),
		'appliesTo': CreatePromoRuleRequestConditionsEligibleToJSON(value.appliesTo),
		'exclusions': CreateAutomaticDiscountRequestExclusionsToJSON(value.exclusions),
		'limits': CreateDiscountCodeRequestRulesLimitsToJSON(value.limits),
		'schedule': CreateDiscountCodeRequestRulesScheduleToJSON(value.schedule),
		'stacking': CreateAutomaticDiscountRequestStackingToJSON(value.stacking),
		'delivery': value.delivery,
		'channels': value.channels === undefined ? undefined : ((value.channels as Array<any>).map(CreateDiscountCodeRequestRulesChannelsItemToJSON)),
		'display': CreateDiscountCodeRequestRulesDisplayToJSON(value.display),
	};
}
