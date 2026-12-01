import { exists, mapValues } from '../../runtime.ts';
import {
  ListPromoRulesItemConditionsEligible,
  ListPromoRulesItemConditionsEligibleFromJSON,
  ListPromoRulesItemConditionsEligibleFromJSONTyped,
  ListPromoRulesItemConditionsEligibleToJSON,
} from './ListPromoRulesItemConditionsEligible.ts';

export interface ListPromoRulesItemConditions {
  /**
   * Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum.
   */
  minItems: number;
  /**
   * Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum.
   */
  minSubtotalCents: number;
  eligible: ListPromoRulesItemConditionsEligible;
}

export function ListPromoRulesItemConditionsFromJSON(json: any): ListPromoRulesItemConditions {
  return ListPromoRulesItemConditionsFromJSONTyped(json, false);
}

export function ListPromoRulesItemConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPromoRulesItemConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minItems': json['minItems'],
    'minSubtotalCents': json['minSubtotalCents'],
    'eligible': ListPromoRulesItemConditionsEligibleFromJSON(json['eligible']),
  };
}

export function ListPromoRulesItemConditionsToJSON(value?: ListPromoRulesItemConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minItems': value.minItems,
    'minSubtotalCents': value.minSubtotalCents,
    'eligible': ListPromoRulesItemConditionsEligibleToJSON(value.eligible),
  };
}

