import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountRequestExclusions,
  CreateAutomaticDiscountRequestExclusionsFromJSON,
  CreateAutomaticDiscountRequestExclusionsFromJSONTyped,
  CreateAutomaticDiscountRequestExclusionsToJSON,
} from '../automatic/CreateAutomaticDiscountRequestExclusions.ts';
import {
  CreateAutomaticDiscountRequestStacking,
  CreateAutomaticDiscountRequestStackingFromJSON,
  CreateAutomaticDiscountRequestStackingFromJSONTyped,
  CreateAutomaticDiscountRequestStackingToJSON,
} from '../automatic/CreateAutomaticDiscountRequestStacking.ts';
import {
  CreateDiscountCodeRequestRulesBxgy,
  CreateDiscountCodeRequestRulesBxgyFromJSON,
  CreateDiscountCodeRequestRulesBxgyFromJSONTyped,
  CreateDiscountCodeRequestRulesBxgyToJSON,
} from './CreateDiscountCodeRequestRulesBxgy.ts';
import {
  CreateDiscountCodeRequestRulesChannelsItem,
  CreateDiscountCodeRequestRulesChannelsItemFromJSON,
  CreateDiscountCodeRequestRulesChannelsItemFromJSONTyped,
  CreateDiscountCodeRequestRulesChannelsItemToJSON,
} from './CreateDiscountCodeRequestRulesChannelsItem.ts';
import {
  CreateDiscountCodeRequestRulesDisplay,
  CreateDiscountCodeRequestRulesDisplayFromJSON,
  CreateDiscountCodeRequestRulesDisplayFromJSONTyped,
  CreateDiscountCodeRequestRulesDisplayToJSON,
} from './CreateDiscountCodeRequestRulesDisplay.ts';
import {
  CreateDiscountCodeRequestRulesFixedPriceSet,
  CreateDiscountCodeRequestRulesFixedPriceSetFromJSON,
  CreateDiscountCodeRequestRulesFixedPriceSetFromJSONTyped,
  CreateDiscountCodeRequestRulesFixedPriceSetToJSON,
} from './CreateDiscountCodeRequestRulesFixedPriceSet.ts';
import {
  CreateDiscountCodeRequestRulesLimits,
  CreateDiscountCodeRequestRulesLimitsFromJSON,
  CreateDiscountCodeRequestRulesLimitsFromJSONTyped,
  CreateDiscountCodeRequestRulesLimitsToJSON,
} from './CreateDiscountCodeRequestRulesLimits.ts';
import {
  CreateDiscountCodeRequestRulesRequirements,
  CreateDiscountCodeRequestRulesRequirementsFromJSON,
  CreateDiscountCodeRequestRulesRequirementsFromJSONTyped,
  CreateDiscountCodeRequestRulesRequirementsToJSON,
} from './CreateDiscountCodeRequestRulesRequirements.ts';
import {
  CreateDiscountCodeRequestRulesSchedule,
  CreateDiscountCodeRequestRulesScheduleFromJSON,
  CreateDiscountCodeRequestRulesScheduleFromJSONTyped,
  CreateDiscountCodeRequestRulesScheduleToJSON,
} from './CreateDiscountCodeRequestRulesSchedule.ts';
import {
  CreateDiscountCodeRequestRulesSpendTiers,
  CreateDiscountCodeRequestRulesSpendTiersFromJSON,
  CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped,
  CreateDiscountCodeRequestRulesSpendTiersToJSON,
} from './CreateDiscountCodeRequestRulesSpendTiers.ts';
import {
  CreateDiscountCodeRequestRulesValue,
  CreateDiscountCodeRequestRulesValueFromJSON,
  CreateDiscountCodeRequestRulesValueFromJSONTyped,
  CreateDiscountCodeRequestRulesValueToJSON,
} from './CreateDiscountCodeRequestRulesValue.ts';
import {
  CreatePromoRuleRequestConditionsEligible,
  CreatePromoRuleRequestConditionsEligibleFromJSON,
  CreatePromoRuleRequestConditionsEligibleFromJSONTyped,
  CreatePromoRuleRequestConditionsEligibleToJSON,
} from '../promo/CreatePromoRuleRequestConditionsEligible.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
    'delivery': !exists(json, 'delivery') ? undefined : json['delivery'],
    'channels': !exists(json, 'channels') ? undefined : ((json['channels'] as Array<any>).map(CreateDiscountCodeRequestRulesChannelsItemFromJSON)),
    'display': !exists(json, 'display') ? undefined : CreateDiscountCodeRequestRulesDisplayFromJSON(json['display']),
  };
}

export function CreateDiscountCodeRequestRulesToJSON(value?: CreateDiscountCodeRequestRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

