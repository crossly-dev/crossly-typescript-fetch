import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseIncome {
  lendingFeesCents: number;
  /**
   * The pool's interest by the user's share of the pool when it was booked. An estimate.
   */
  stakingInterestEstimateCents: number;
  stakingLossEstimateCents: number;
  marketMakerRewardsCents: number;
}

export function GetVaultMarketTaxResponseIncomeFromJSON(json: any): GetVaultMarketTaxResponseIncome {
  return GetVaultMarketTaxResponseIncomeFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseIncomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseIncome {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lendingFeesCents': json['lendingFeesCents'],
    'stakingInterestEstimateCents': json['stakingInterestEstimateCents'],
    'stakingLossEstimateCents': json['stakingLossEstimateCents'],
    'marketMakerRewardsCents': json['marketMakerRewardsCents'],
  };
}

export function GetVaultMarketTaxResponseIncomeToJSON(value?: GetVaultMarketTaxResponseIncome | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lendingFeesCents': value.lendingFeesCents,
    'stakingInterestEstimateCents': value.stakingInterestEstimateCents,
    'stakingLossEstimateCents': value.stakingLossEstimateCents,
    'marketMakerRewardsCents': value.marketMakerRewardsCents,
  };
}

