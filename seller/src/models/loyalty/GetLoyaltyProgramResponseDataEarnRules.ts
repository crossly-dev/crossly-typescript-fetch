import { exists, mapValues } from '../../runtime.ts';
/**
 * E2: points outside checkout.
 */
export interface GetLoyaltyProgramResponseDataEarnRules {
  /**
   * Points for checking in at one of the seller's events (once per ticket).
   */
  checkIn: number;
  /**
   * Points for a verified purchase review with at least one photo (once per purchase).
   */
  photoReview: number;
  /**
   * Points for each captured group-buy commitment (once per commitment).
   */
  groupBuyCapture: number;
  /**
   * Scavenger hunts may pay their prizes in this club's points.
   */
  huntEnabled: boolean;
}

export function GetLoyaltyProgramResponseDataEarnRulesFromJSON(json: any): GetLoyaltyProgramResponseDataEarnRules {
  return GetLoyaltyProgramResponseDataEarnRulesFromJSONTyped(json, false);
}

export function GetLoyaltyProgramResponseDataEarnRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseDataEarnRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checkIn': json['checkIn'],
    'photoReview': json['photoReview'],
    'groupBuyCapture': json['groupBuyCapture'],
    'huntEnabled': json['huntEnabled'],
  };
}

export function GetLoyaltyProgramResponseDataEarnRulesToJSON(value?: GetLoyaltyProgramResponseDataEarnRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checkIn': value.checkIn,
    'photoReview': value.photoReview,
    'groupBuyCapture': value.groupBuyCapture,
    'huntEnabled': value.huntEnabled,
  };
}

