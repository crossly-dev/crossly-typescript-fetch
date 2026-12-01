import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountOfferRuleResponseDataRulesFollowUps {
  /**
   * Days after the previous offer.
   */
  afterDays: number;
  /**
   * Percentage points added to the previous offer's discount.
   */
  extraPercent: number;
}

export function GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSON(json: any): GetDiscountOfferRuleResponseDataRulesFollowUps {
  return GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataRulesFollowUps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'afterDays': json['afterDays'],
    'extraPercent': json['extraPercent'],
  };
}

export function GetDiscountOfferRuleResponseDataRulesFollowUpsToJSON(value?: GetDiscountOfferRuleResponseDataRulesFollowUps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'afterDays': value.afterDays,
    'extraPercent': value.extraPercent,
  };
}

