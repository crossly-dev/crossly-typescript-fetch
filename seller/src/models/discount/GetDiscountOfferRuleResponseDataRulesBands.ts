import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountOfferRuleResponseDataRulesBands {
  /**
   * Inclusive lower bound of the listing price, in cents.
   */
  minCents: number;
  /**
   * Exclusive upper bound, in cents; null = no upper bound.
   */
  maxCents?: number | null;
  percentOff: number;
}

export function GetDiscountOfferRuleResponseDataRulesBandsFromJSON(json: any): GetDiscountOfferRuleResponseDataRulesBands {
  return GetDiscountOfferRuleResponseDataRulesBandsFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataRulesBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataRulesBands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minCents': json['minCents'],
    'maxCents': !exists(json, 'maxCents') ? undefined : json['maxCents'],
    'percentOff': json['percentOff'],
  };
}

export function GetDiscountOfferRuleResponseDataRulesBandsToJSON(value?: GetDiscountOfferRuleResponseDataRulesBands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minCents': value.minCents,
    'maxCents': value.maxCents,
    'percentOff': value.percentOff,
  };
}

