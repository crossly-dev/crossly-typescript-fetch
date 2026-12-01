import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRuleRequestConditionsEligible,
  CreatePromoRuleRequestConditionsEligibleFromJSON,
  CreatePromoRuleRequestConditionsEligibleFromJSONTyped,
  CreatePromoRuleRequestConditionsEligibleToJSON,
} from './CreatePromoRuleRequestConditionsEligible.ts';

export interface CreatePromoRuleRequestConditions {
  /**
   * Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum.
   */
  minItems?: number;
  /**
   * Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum.
   */
  minSubtotalCents?: number;
  eligible?: CreatePromoRuleRequestConditionsEligible;
}

export function CreatePromoRuleRequestConditionsFromJSON(json: any): CreatePromoRuleRequestConditions {
  return CreatePromoRuleRequestConditionsFromJSONTyped(json, false);
}

export function CreatePromoRuleRequestConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequestConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minItems': !exists(json, 'minItems') ? undefined : json['minItems'],
    'minSubtotalCents': !exists(json, 'minSubtotalCents') ? undefined : json['minSubtotalCents'],
    'eligible': !exists(json, 'eligible') ? undefined : CreatePromoRuleRequestConditionsEligibleFromJSON(json['eligible']),
  };
}

export function CreatePromoRuleRequestConditionsToJSON(value?: CreatePromoRuleRequestConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minItems': value.minItems,
    'minSubtotalCents': value.minSubtotalCents,
    'eligible': CreatePromoRuleRequestConditionsEligibleToJSON(value.eligible),
  };
}

