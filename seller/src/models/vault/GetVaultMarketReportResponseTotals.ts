import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketReportResponseTotals {
  tradedMarkets: number;
  reliableMarkets: number;
  trades: number;
  loansOpened: number;
}

export function GetVaultMarketReportResponseTotalsFromJSON(json: any): GetVaultMarketReportResponseTotals {
  return GetVaultMarketReportResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tradedMarkets': json['tradedMarkets'],
    'reliableMarkets': json['reliableMarkets'],
    'trades': json['trades'],
    'loansOpened': json['loansOpened'],
  };
}

export function GetVaultMarketReportResponseTotalsToJSON(value?: GetVaultMarketReportResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tradedMarkets': value.tradedMarkets,
    'reliableMarkets': value.reliableMarkets,
    'trades': value.trades,
    'loansOpened': value.loansOpened,
  };
}

