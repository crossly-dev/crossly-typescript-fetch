import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodeRequestRulesLimitsRegions,
  CreateDiscountCodeRequestRulesLimitsRegionsFromJSON,
  CreateDiscountCodeRequestRulesLimitsRegionsFromJSONTyped,
  CreateDiscountCodeRequestRulesLimitsRegionsToJSON,
} from './CreateDiscountCodeRequestRulesLimitsRegions.ts';

export interface CreateDiscountCodeRequestRulesLimits {
  totalUses?: number | null;
  usesPerBuyer?: number | null;
  usesPerDay?: number | null;
  /**
   * Total $ the code may give away, across every order.
   */
  budgetCents?: number | null;
  onePerOrder?: boolean;
  regions?: CreateDiscountCodeRequestRulesLimitsRegions;
}

export function CreateDiscountCodeRequestRulesLimitsFromJSON(json: any): CreateDiscountCodeRequestRulesLimits {
  return CreateDiscountCodeRequestRulesLimitsFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totalUses': !exists(json, 'totalUses') ? undefined : json['totalUses'],
    'usesPerBuyer': !exists(json, 'usesPerBuyer') ? undefined : json['usesPerBuyer'],
    'usesPerDay': !exists(json, 'usesPerDay') ? undefined : json['usesPerDay'],
    'budgetCents': !exists(json, 'budgetCents') ? undefined : json['budgetCents'],
    'onePerOrder': !exists(json, 'onePerOrder') ? undefined : json['onePerOrder'],
    'regions': !exists(json, 'regions') ? undefined : CreateDiscountCodeRequestRulesLimitsRegionsFromJSON(json['regions']),
  };
}

export function CreateDiscountCodeRequestRulesLimitsToJSON(value?: CreateDiscountCodeRequestRulesLimits | null): any {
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
    'regions': CreateDiscountCodeRequestRulesLimitsRegionsToJSON(value.regions),
  };
}

