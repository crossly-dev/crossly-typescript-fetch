import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEconomyResponseDataTerms {
  creatorCashShareBps: number;
  toolboxShareBps: number;
  cosmRoyaltyBps: number;
  affiliateFeeShareBps: number;
  attributionDays: number;
  payoutMinimumCents: number;
  maturityDays: number;
  renewalGraceDays: number;
  receiptRefundDays: number;
  consumableSelfRefundMinutes: number;
  /**
   * Creator Rewards (0891): the pool's share of Crossly's net Worlds take, in bps.
   */
  rewardsPoolShareBps: number;
  /**
   * Creator Rewards formula version (0930): 1 = counted minutes, 2 = retention + new-player weights.
   */
  rewardsFormulaVersion: number;
  /**
   * v2: extra weight on a retained player's minutes, in bps (5000 = ×1.5).
   */
  rewardsRetentionBonusBps: number;
  /**
   * v2: extra weight on a new player's minutes, in bps.
   */
  rewardsNewPlayerBonusBps: number;
  /**
   * In-experience ads (0910): the game creator's share of Crossly's ad REVENUE
   * (the 80% revenue side of on-platform CBX ad spend) on clicks served in the
   * game, paid only on the part of a charge settled from earned CBX.
   */
  adSurfaceShareBps: number;
}

export function GetWorldEconomyResponseDataTermsFromJSON(json: any): GetWorldEconomyResponseDataTerms {
  return GetWorldEconomyResponseDataTermsFromJSONTyped(json, false);
}

export function GetWorldEconomyResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponseDataTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creatorCashShareBps': json['creatorCashShareBps'],
    'toolboxShareBps': json['toolboxShareBps'],
    'cosmRoyaltyBps': json['cosmRoyaltyBps'],
    'affiliateFeeShareBps': json['affiliateFeeShareBps'],
    'attributionDays': json['attributionDays'],
    'payoutMinimumCents': json['payoutMinimumCents'],
    'maturityDays': json['maturityDays'],
    'renewalGraceDays': json['renewalGraceDays'],
    'receiptRefundDays': json['receiptRefundDays'],
    'consumableSelfRefundMinutes': json['consumableSelfRefundMinutes'],
    'rewardsPoolShareBps': json['rewardsPoolShareBps'],
    'rewardsFormulaVersion': json['rewardsFormulaVersion'],
    'rewardsRetentionBonusBps': json['rewardsRetentionBonusBps'],
    'rewardsNewPlayerBonusBps': json['rewardsNewPlayerBonusBps'],
    'adSurfaceShareBps': json['adSurfaceShareBps'],
  };
}

export function GetWorldEconomyResponseDataTermsToJSON(value?: GetWorldEconomyResponseDataTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creatorCashShareBps': value.creatorCashShareBps,
    'toolboxShareBps': value.toolboxShareBps,
    'cosmRoyaltyBps': value.cosmRoyaltyBps,
    'affiliateFeeShareBps': value.affiliateFeeShareBps,
    'attributionDays': value.attributionDays,
    'payoutMinimumCents': value.payoutMinimumCents,
    'maturityDays': value.maturityDays,
    'renewalGraceDays': value.renewalGraceDays,
    'receiptRefundDays': value.receiptRefundDays,
    'consumableSelfRefundMinutes': value.consumableSelfRefundMinutes,
    'rewardsPoolShareBps': value.rewardsPoolShareBps,
    'rewardsFormulaVersion': value.rewardsFormulaVersion,
    'rewardsRetentionBonusBps': value.rewardsRetentionBonusBps,
    'rewardsNewPlayerBonusBps': value.rewardsNewPlayerBonusBps,
    'adSurfaceShareBps': value.adSurfaceShareBps,
  };
}

