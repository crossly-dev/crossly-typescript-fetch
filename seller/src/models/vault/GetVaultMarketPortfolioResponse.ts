import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPortfolioResponseHoldings,
  GetVaultMarketPortfolioResponseHoldingsFromJSON,
  GetVaultMarketPortfolioResponseHoldingsFromJSONTyped,
  GetVaultMarketPortfolioResponseHoldingsToJSON,
} from './GetVaultMarketPortfolioResponseHoldings.ts';
import {
  GetVaultMarketPortfolioResponseOnLoan,
  GetVaultMarketPortfolioResponseOnLoanFromJSON,
  GetVaultMarketPortfolioResponseOnLoanFromJSONTyped,
  GetVaultMarketPortfolioResponseOnLoanToJSON,
} from './GetVaultMarketPortfolioResponseOnLoan.ts';
import {
  GetVaultMarketPortfolioResponseShares,
  GetVaultMarketPortfolioResponseSharesFromJSON,
  GetVaultMarketPortfolioResponseSharesFromJSONTyped,
  GetVaultMarketPortfolioResponseSharesToJSON,
} from './GetVaultMarketPortfolioResponseShares.ts';
import {
  GetVaultMarketPortfolioResponseTotals,
  GetVaultMarketPortfolioResponseTotalsFromJSON,
  GetVaultMarketPortfolioResponseTotalsFromJSONTyped,
  GetVaultMarketPortfolioResponseTotalsToJSON,
} from './GetVaultMarketPortfolioResponseTotals.ts';

export interface GetVaultMarketPortfolioResponse {
  holdings: Array<GetVaultMarketPortfolioResponseHoldings>;
  shares: GetVaultMarketPortfolioResponseShares;
  onLoan: Array<GetVaultMarketPortfolioResponseOnLoan>;
  totals: GetVaultMarketPortfolioResponseTotals;
}

export function GetVaultMarketPortfolioResponseFromJSON(json: any): GetVaultMarketPortfolioResponse {
  return GetVaultMarketPortfolioResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holdings': ((json['holdings'] as Array<any>).map(GetVaultMarketPortfolioResponseHoldingsFromJSON)),
    'shares': GetVaultMarketPortfolioResponseSharesFromJSON(json['shares']),
    'onLoan': ((json['onLoan'] as Array<any>).map(GetVaultMarketPortfolioResponseOnLoanFromJSON)),
    'totals': GetVaultMarketPortfolioResponseTotalsFromJSON(json['totals']),
  };
}

export function GetVaultMarketPortfolioResponseToJSON(value?: GetVaultMarketPortfolioResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holdings': ((value.holdings as Array<any>).map(GetVaultMarketPortfolioResponseHoldingsToJSON)),
    'shares': GetVaultMarketPortfolioResponseSharesToJSON(value.shares),
    'onLoan': ((value.onLoan as Array<any>).map(GetVaultMarketPortfolioResponseOnLoanToJSON)),
    'totals': GetVaultMarketPortfolioResponseTotalsToJSON(value.totals),
  };
}

