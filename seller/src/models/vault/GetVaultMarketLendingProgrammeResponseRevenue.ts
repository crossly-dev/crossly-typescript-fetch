import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLendingProgrammeResponseRevenue {
  accruedCents: number;
  paidCents: number;
  unpaidCents: number;
  note: string;
}

export function GetVaultMarketLendingProgrammeResponseRevenueFromJSON(json: any): GetVaultMarketLendingProgrammeResponseRevenue {
  return GetVaultMarketLendingProgrammeResponseRevenueFromJSONTyped(json, false);
}

export function GetVaultMarketLendingProgrammeResponseRevenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingProgrammeResponseRevenue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accruedCents': json['accruedCents'],
    'paidCents': json['paidCents'],
    'unpaidCents': json['unpaidCents'],
    'note': json['note'],
  };
}

export function GetVaultMarketLendingProgrammeResponseRevenueToJSON(value?: GetVaultMarketLendingProgrammeResponseRevenue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accruedCents': value.accruedCents,
    'paidCents': value.paidCents,
    'unpaidCents': value.unpaidCents,
    'note': value.note,
  };
}

