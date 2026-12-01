import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPortfolioHistoryResponseSeries {
  day: string;
  totalCents: number;
  vaultCents: number;
  onLoanCents: number;
  positionsCents: number;
  units: number;
}

export function GetVaultMarketPortfolioHistoryResponseSeriesFromJSON(json: any): GetVaultMarketPortfolioHistoryResponseSeries {
  return GetVaultMarketPortfolioHistoryResponseSeriesFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioHistoryResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponseSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'totalCents': json['totalCents'],
    'vaultCents': json['vaultCents'],
    'onLoanCents': json['onLoanCents'],
    'positionsCents': json['positionsCents'],
    'units': json['units'],
  };
}

export function GetVaultMarketPortfolioHistoryResponseSeriesToJSON(value?: GetVaultMarketPortfolioHistoryResponseSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'totalCents': value.totalCents,
    'vaultCents': value.vaultCents,
    'onLoanCents': value.onLoanCents,
    'positionsCents': value.positionsCents,
    'units': value.units,
  };
}

