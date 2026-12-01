import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountCodesItemRulesLimitsRegions,
  ListDiscountCodesItemRulesLimitsRegionsFromJSON,
  ListDiscountCodesItemRulesLimitsRegionsFromJSONTyped,
  ListDiscountCodesItemRulesLimitsRegionsToJSON,
} from './ListDiscountCodesItemRulesLimitsRegions.ts';

export interface ListDiscountCodesItemRulesLimits {
  totalUses?: number | null;
  usesPerBuyer?: number | null;
  usesPerDay?: number | null;
  /**
   * Total $ the code may give away, across every order.
   */
  budgetCents?: number | null;
  onePerOrder: boolean;
  regions: ListDiscountCodesItemRulesLimitsRegions;
}

export function ListDiscountCodesItemRulesLimitsFromJSON(json: any): ListDiscountCodesItemRulesLimits {
  return ListDiscountCodesItemRulesLimitsFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totalUses': !exists(json, 'totalUses') ? undefined : json['totalUses'],
    'usesPerBuyer': !exists(json, 'usesPerBuyer') ? undefined : json['usesPerBuyer'],
    'usesPerDay': !exists(json, 'usesPerDay') ? undefined : json['usesPerDay'],
    'budgetCents': !exists(json, 'budgetCents') ? undefined : json['budgetCents'],
    'onePerOrder': json['onePerOrder'],
    'regions': ListDiscountCodesItemRulesLimitsRegionsFromJSON(json['regions']),
  };
}

export function ListDiscountCodesItemRulesLimitsToJSON(value?: ListDiscountCodesItemRulesLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'totalUses': value.totalUses,
    'usesPerBuyer': value.usesPerBuyer,
    'usesPerDay': value.usesPerDay,
    'budgetCents': value.budgetCents,
    'onePerOrder': value.onePerOrder,
    'regions': ListDiscountCodesItemRulesLimitsRegionsToJSON(value.regions),
  };
}

