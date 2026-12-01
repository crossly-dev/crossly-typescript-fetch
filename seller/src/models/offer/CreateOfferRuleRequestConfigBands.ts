import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRuleRequestConfigBands {
  fromCents: number;
  /**
   * Exclusive; null = no upper bound (only the last band).
   */
  toCents: number | null;
  discountPercent: number;
}

export function CreateOfferRuleRequestConfigBandsFromJSON(json: any): CreateOfferRuleRequestConfigBands {
  return CreateOfferRuleRequestConfigBandsFromJSONTyped(json, false);
}

export function CreateOfferRuleRequestConfigBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfigBands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fromCents': json['fromCents'],
    'toCents': json['toCents'],
    'discountPercent': json['discountPercent'],
  };
}

export function CreateOfferRuleRequestConfigBandsToJSON(value?: CreateOfferRuleRequestConfigBands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fromCents': value.fromCents,
    'toCents': value.toCents,
    'discountPercent': value.discountPercent,
  };
}

