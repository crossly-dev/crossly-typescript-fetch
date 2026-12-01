import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodeRequestRulesFixedPriceSet,
  CreateDiscountCodeRequestRulesFixedPriceSetFromJSON,
  CreateDiscountCodeRequestRulesFixedPriceSetFromJSONTyped,
  CreateDiscountCodeRequestRulesFixedPriceSetToJSON,
} from './CreateDiscountCodeRequestRulesFixedPriceSet.ts';
import {
  CreateDiscountCodeRequestRulesSpendTiers,
  CreateDiscountCodeRequestRulesSpendTiersFromJSON,
  CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped,
  CreateDiscountCodeRequestRulesSpendTiersToJSON,
} from './CreateDiscountCodeRequestRulesSpendTiers.ts';
import {
  ListAutomaticDiscountsItemExclusions,
  ListAutomaticDiscountsItemExclusionsFromJSON,
  ListAutomaticDiscountsItemExclusionsFromJSONTyped,
  ListAutomaticDiscountsItemExclusionsToJSON,
} from '../automatic/ListAutomaticDiscountsItemExclusions.ts';
import {
  ListAutomaticDiscountsItemStacking,
  ListAutomaticDiscountsItemStackingFromJSON,
  ListAutomaticDiscountsItemStackingFromJSONTyped,
  ListAutomaticDiscountsItemStackingToJSON,
} from '../automatic/ListAutomaticDiscountsItemStacking.ts';
import {
  ListDiscountCodesItemRulesBxgy,
  ListDiscountCodesItemRulesBxgyFromJSON,
  ListDiscountCodesItemRulesBxgyFromJSONTyped,
  ListDiscountCodesItemRulesBxgyToJSON,
} from './ListDiscountCodesItemRulesBxgy.ts';
import {
  ListDiscountCodesItemRulesChannelsItem,
  ListDiscountCodesItemRulesChannelsItemFromJSON,
  ListDiscountCodesItemRulesChannelsItemFromJSONTyped,
  ListDiscountCodesItemRulesChannelsItemToJSON,
} from './ListDiscountCodesItemRulesChannelsItem.ts';
import {
  ListDiscountCodesItemRulesDisplay,
  ListDiscountCodesItemRulesDisplayFromJSON,
  ListDiscountCodesItemRulesDisplayFromJSONTyped,
  ListDiscountCodesItemRulesDisplayToJSON,
} from './ListDiscountCodesItemRulesDisplay.ts';
import {
  ListDiscountCodesItemRulesLimits,
  ListDiscountCodesItemRulesLimitsFromJSON,
  ListDiscountCodesItemRulesLimitsFromJSONTyped,
  ListDiscountCodesItemRulesLimitsToJSON,
} from './ListDiscountCodesItemRulesLimits.ts';
import {
  ListDiscountCodesItemRulesRequirements,
  ListDiscountCodesItemRulesRequirementsFromJSON,
  ListDiscountCodesItemRulesRequirementsFromJSONTyped,
  ListDiscountCodesItemRulesRequirementsToJSON,
} from './ListDiscountCodesItemRulesRequirements.ts';
import {
  ListDiscountCodesItemRulesSchedule,
  ListDiscountCodesItemRulesScheduleFromJSON,
  ListDiscountCodesItemRulesScheduleFromJSONTyped,
  ListDiscountCodesItemRulesScheduleToJSON,
} from './ListDiscountCodesItemRulesSchedule.ts';
import {
  ListDiscountCodesItemRulesValue,
  ListDiscountCodesItemRulesValueFromJSON,
  ListDiscountCodesItemRulesValueFromJSONTyped,
  ListDiscountCodesItemRulesValueToJSON,
} from './ListDiscountCodesItemRulesValue.ts';
import {
  ListPromoRulesItemConditionsEligible,
  ListPromoRulesItemConditionsEligibleFromJSON,
  ListPromoRulesItemConditionsEligibleFromJSONTyped,
  ListPromoRulesItemConditionsEligibleToJSON,
} from '../promo/ListPromoRulesItemConditionsEligible.ts';

export interface ListDiscountCodesItemRules {
  value: ListDiscountCodesItemRulesValue;
  bxgy?: ListDiscountCodesItemRulesBxgy | null;
  spendTiers: Array<CreateDiscountCodeRequestRulesSpendTiers>;
  fixedPriceSet?: CreateDiscountCodeRequestRulesFixedPriceSet | null;
  requirements: ListDiscountCodesItemRulesRequirements;
  appliesTo: ListPromoRulesItemConditionsEligible;
  exclusions: ListAutomaticDiscountsItemExclusions;
  limits: ListDiscountCodesItemRulesLimits;
  schedule: ListDiscountCodesItemRulesSchedule;
  stacking: ListAutomaticDiscountsItemStacking;
  delivery: ListDiscountCodesItemRulesDeliveryEnum;
  channels: Array<ListDiscountCodesItemRulesChannelsItem>;
  display: ListDiscountCodesItemRulesDisplay;
}

export enum ListDiscountCodesItemRulesDeliveryEnum {
  Code = 'code',
  AutoApply = 'auto_apply',
  UniqueBulk = 'unique_bulk'
}

export function ListDiscountCodesItemRulesFromJSON(json: any): ListDiscountCodesItemRules {
  return ListDiscountCodesItemRulesFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': ListDiscountCodesItemRulesValueFromJSON(json['value']),
    'bxgy': !exists(json, 'bxgy') ? undefined : ListDiscountCodesItemRulesBxgyFromJSON(json['bxgy']),
    'spendTiers': ((json['spendTiers'] as Array<any>).map(CreateDiscountCodeRequestRulesSpendTiersFromJSON)),
    'fixedPriceSet': !exists(json, 'fixedPriceSet') ? undefined : CreateDiscountCodeRequestRulesFixedPriceSetFromJSON(json['fixedPriceSet']),
    'requirements': ListDiscountCodesItemRulesRequirementsFromJSON(json['requirements']),
    'appliesTo': ListPromoRulesItemConditionsEligibleFromJSON(json['appliesTo']),
    'exclusions': ListAutomaticDiscountsItemExclusionsFromJSON(json['exclusions']),
    'limits': ListDiscountCodesItemRulesLimitsFromJSON(json['limits']),
    'schedule': ListDiscountCodesItemRulesScheduleFromJSON(json['schedule']),
    'stacking': ListAutomaticDiscountsItemStackingFromJSON(json['stacking']),
    'delivery': json['delivery'],
    'channels': ((json['channels'] as Array<any>).map(ListDiscountCodesItemRulesChannelsItemFromJSON)),
    'display': ListDiscountCodesItemRulesDisplayFromJSON(json['display']),
  };
}

export function ListDiscountCodesItemRulesToJSON(value?: ListDiscountCodesItemRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': ListDiscountCodesItemRulesValueToJSON(value.value),
    'bxgy': ListDiscountCodesItemRulesBxgyToJSON(value.bxgy),
    'spendTiers': ((value.spendTiers as Array<any>).map(CreateDiscountCodeRequestRulesSpendTiersToJSON)),
    'fixedPriceSet': CreateDiscountCodeRequestRulesFixedPriceSetToJSON(value.fixedPriceSet),
    'requirements': ListDiscountCodesItemRulesRequirementsToJSON(value.requirements),
    'appliesTo': ListPromoRulesItemConditionsEligibleToJSON(value.appliesTo),
    'exclusions': ListAutomaticDiscountsItemExclusionsToJSON(value.exclusions),
    'limits': ListDiscountCodesItemRulesLimitsToJSON(value.limits),
    'schedule': ListDiscountCodesItemRulesScheduleToJSON(value.schedule),
    'stacking': ListAutomaticDiscountsItemStackingToJSON(value.stacking),
    'delivery': value.delivery,
    'channels': ((value.channels as Array<any>).map(ListDiscountCodesItemRulesChannelsItemToJSON)),
    'display': ListDiscountCodesItemRulesDisplayToJSON(value.display),
  };
}

