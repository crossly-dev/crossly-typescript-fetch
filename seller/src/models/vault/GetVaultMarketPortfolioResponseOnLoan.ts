import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPortfolioResponseOnLoan {
  feesAccruedCents: number;
  markCents?: number | null;
  markQuality: GetVaultMarketPortfolioResponseOnLoanMarkQualityEnum;
  id: string;
  bookKey: string;
  status: string;
  aprBps: number;
  feesPaidCents: number;
  recallDueAt?: Date | null;
}

export enum GetVaultMarketPortfolioResponseOnLoanMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketPortfolioResponseOnLoanFromJSON(json: any): GetVaultMarketPortfolioResponseOnLoan {
  return GetVaultMarketPortfolioResponseOnLoanFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioResponseOnLoanFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponseOnLoan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'feesAccruedCents': json['feesAccruedCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': json['markQuality'],
    'id': json['id'],
    'bookKey': json['bookKey'],
    'status': json['status'],
    'aprBps': json['aprBps'],
    'feesPaidCents': json['feesPaidCents'],
    'recallDueAt': !exists(json, 'recallDueAt') ? undefined : (json['recallDueAt'] === null ? null : new Date(json['recallDueAt'])),
  };
}

export function GetVaultMarketPortfolioResponseOnLoanToJSON(value?: GetVaultMarketPortfolioResponseOnLoan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'feesAccruedCents': value.feesAccruedCents,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'id': value.id,
    'bookKey': value.bookKey,
    'status': value.status,
    'aprBps': value.aprBps,
    'feesPaidCents': value.feesPaidCents,
    'recallDueAt': value.recallDueAt === undefined ? undefined : (value.recallDueAt === null ? null : value.recallDueAt.toISOString()),
  };
}

