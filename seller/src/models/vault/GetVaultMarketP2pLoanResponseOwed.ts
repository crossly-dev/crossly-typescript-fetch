import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketP2pLoanResponseOwed {
  principalCents: number;
  interestCents: number;
  totalCents: number;
}

export function GetVaultMarketP2pLoanResponseOwedFromJSON(json: any): GetVaultMarketP2pLoanResponseOwed {
  return GetVaultMarketP2pLoanResponseOwedFromJSONTyped(json, false);
}

export function GetVaultMarketP2pLoanResponseOwedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseOwed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'principalCents': json['principalCents'],
    'interestCents': json['interestCents'],
    'totalCents': json['totalCents'],
  };
}

export function GetVaultMarketP2pLoanResponseOwedToJSON(value?: GetVaultMarketP2pLoanResponseOwed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'principalCents': value.principalCents,
    'interestCents': value.interestCents,
    'totalCents': value.totalCents,
  };
}

