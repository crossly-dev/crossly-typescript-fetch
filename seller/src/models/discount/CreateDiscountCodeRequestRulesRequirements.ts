import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesRequirements {
  minSubtotalCents?: number;
  minItemCount?: number;
  firstOrderOnly?: boolean;
  returningOnly?: boolean;
  mustFollowStore?: boolean;
  /**
   * A loyalty tier id: the buyer's tier must be this one or above.
   */
  loyaltyTierMinId?: string | null;
  verifiedTradeBuyer?: boolean;
  channel?: CreateDiscountCodeRequestRulesRequirementsChannelEnum;
  /**
   * A store segment id (Hub → Marketing → Audiences): only people in that segment may use the code.
   */
  segmentId?: string | null;
}

export enum CreateDiscountCodeRequestRulesRequirementsChannelEnum {
  Retail = 'retail',
  Any = 'any',
  Wholesale = 'wholesale'
}

export function CreateDiscountCodeRequestRulesRequirementsFromJSON(json: any): CreateDiscountCodeRequestRulesRequirements {
  return CreateDiscountCodeRequestRulesRequirementsFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesRequirements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minSubtotalCents': !exists(json, 'minSubtotalCents') ? undefined : json['minSubtotalCents'],
    'minItemCount': !exists(json, 'minItemCount') ? undefined : json['minItemCount'],
    'firstOrderOnly': !exists(json, 'firstOrderOnly') ? undefined : json['firstOrderOnly'],
    'returningOnly': !exists(json, 'returningOnly') ? undefined : json['returningOnly'],
    'mustFollowStore': !exists(json, 'mustFollowStore') ? undefined : json['mustFollowStore'],
    'loyaltyTierMinId': !exists(json, 'loyaltyTierMinId') ? undefined : json['loyaltyTierMinId'],
    'verifiedTradeBuyer': !exists(json, 'verifiedTradeBuyer') ? undefined : json['verifiedTradeBuyer'],
    'channel': !exists(json, 'channel') ? undefined : json['channel'],
    'segmentId': !exists(json, 'segmentId') ? undefined : json['segmentId'],
  };
}

export function CreateDiscountCodeRequestRulesRequirementsToJSON(value?: CreateDiscountCodeRequestRulesRequirements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minSubtotalCents': value.minSubtotalCents,
    'minItemCount': value.minItemCount,
    'firstOrderOnly': value.firstOrderOnly,
    'returningOnly': value.returningOnly,
    'mustFollowStore': value.mustFollowStore,
    'loyaltyTierMinId': value.loyaltyTierMinId,
    'verifiedTradeBuyer': value.verifiedTradeBuyer,
    'channel': value.channel,
    'segmentId': value.segmentId,
  };
}

