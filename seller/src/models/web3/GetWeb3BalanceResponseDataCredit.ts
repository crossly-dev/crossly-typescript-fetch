import { exists, mapValues } from '../../runtime.ts';
/**
 * Platform-held CBX: EARNED (withdrawable once matured, minus anything staked) and GRANTED (spend-only).
 */
export interface GetWeb3BalanceResponseDataCredit {
  earnedBaseUnits: string;
  stakedBaseUnits: string;
  withdrawableBaseUnits: string;
  grantedBaseUnits: string;
  /**
   * Crossly Funding CBX: spendable only on the approved uses of your funding line, never withdrawn.
   */
  fundingRestrictedBaseUnits: string;
}

export function GetWeb3BalanceResponseDataCreditFromJSON(json: any): GetWeb3BalanceResponseDataCredit {
  return GetWeb3BalanceResponseDataCreditFromJSONTyped(json, false);
}

export function GetWeb3BalanceResponseDataCreditFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponseDataCredit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'earnedBaseUnits': json['earnedBaseUnits'],
    'stakedBaseUnits': json['stakedBaseUnits'],
    'withdrawableBaseUnits': json['withdrawableBaseUnits'],
    'grantedBaseUnits': json['grantedBaseUnits'],
    'fundingRestrictedBaseUnits': json['fundingRestrictedBaseUnits'],
  };
}

export function GetWeb3BalanceResponseDataCreditToJSON(value?: GetWeb3BalanceResponseDataCredit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'earnedBaseUnits': value.earnedBaseUnits,
    'stakedBaseUnits': value.stakedBaseUnits,
    'withdrawableBaseUnits': value.withdrawableBaseUnits,
    'grantedBaseUnits': value.grantedBaseUnits,
    'fundingRestrictedBaseUnits': value.fundingRestrictedBaseUnits,
  };
}

