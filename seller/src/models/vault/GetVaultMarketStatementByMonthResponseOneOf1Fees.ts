import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketStatementByMonthResponseOneOf1Fees {
  saleFeesCents: number;
  positionFeesPaidCents: number;
  lendingFeesEarnedCents: number;
  storageAccruedOnHeldCents: number;
  notes: Array<string>;
}

export function GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1Fees {
  return GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1Fees {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleFeesCents': json['saleFeesCents'],
    'positionFeesPaidCents': json['positionFeesPaidCents'],
    'lendingFeesEarnedCents': json['lendingFeesEarnedCents'],
    'storageAccruedOnHeldCents': json['storageAccruedOnHeldCents'],
    'notes': json['notes'],
  };
}

export function GetVaultMarketStatementByMonthResponseOneOf1FeesToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1Fees | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleFeesCents': value.saleFeesCents,
    'positionFeesPaidCents': value.positionFeesPaidCents,
    'lendingFeesEarnedCents': value.lendingFeesEarnedCents,
    'storageAccruedOnHeldCents': value.storageAccruedOnHeldCents,
    'notes': value.notes,
  };
}

