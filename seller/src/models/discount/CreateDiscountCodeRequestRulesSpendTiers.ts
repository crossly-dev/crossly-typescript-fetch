import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesSpendTiers {
  minSubtotalCents: number;
  offCents: number;
}

export function CreateDiscountCodeRequestRulesSpendTiersFromJSON(json: any): CreateDiscountCodeRequestRulesSpendTiers {
  return CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesSpendTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesSpendTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minSubtotalCents': json['minSubtotalCents'],
    'offCents': json['offCents'],
  };
}

export function CreateDiscountCodeRequestRulesSpendTiersToJSON(value?: CreateDiscountCodeRequestRulesSpendTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minSubtotalCents': value.minSubtotalCents,
    'offCents': value.offCents,
  };
}

