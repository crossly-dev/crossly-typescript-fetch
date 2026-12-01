import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketP2pDashboardResponseLending {
  loans: number;
  owedToYouCents: number;
  dailyInterestCents: number;
  called: number;
}

export function GetVaultMarketP2pDashboardResponseLendingFromJSON(json: any): GetVaultMarketP2pDashboardResponseLending {
  return GetVaultMarketP2pDashboardResponseLendingFromJSONTyped(json, false);
}

export function GetVaultMarketP2pDashboardResponseLendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponseLending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'loans': json['loans'],
    'owedToYouCents': json['owedToYouCents'],
    'dailyInterestCents': json['dailyInterestCents'],
    'called': json['called'],
  };
}

export function GetVaultMarketP2pDashboardResponseLendingToJSON(value?: GetVaultMarketP2pDashboardResponseLending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'loans': value.loans,
    'owedToYouCents': value.owedToYouCents,
    'dailyInterestCents': value.dailyInterestCents,
    'called': value.called,
  };
}

