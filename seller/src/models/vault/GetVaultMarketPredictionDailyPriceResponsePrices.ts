import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionDailyPriceResponsePrices {
  marketId: string;
  ticker: string;
  title: string;
  venue: string;
  yesSettleCents?: number | null;
  basis: string;
  volumeContracts: number;
  openInterest: number;
}

export function GetVaultMarketPredictionDailyPriceResponsePricesFromJSON(json: any): GetVaultMarketPredictionDailyPriceResponsePrices {
  return GetVaultMarketPredictionDailyPriceResponsePricesFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionDailyPriceResponsePricesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionDailyPriceResponsePrices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'ticker': json['ticker'],
    'title': json['title'],
    'venue': json['venue'],
    'yesSettleCents': !exists(json, 'yesSettleCents') ? undefined : json['yesSettleCents'],
    'basis': json['basis'],
    'volumeContracts': json['volumeContracts'],
    'openInterest': json['openInterest'],
  };
}

export function GetVaultMarketPredictionDailyPriceResponsePricesToJSON(value?: GetVaultMarketPredictionDailyPriceResponsePrices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'ticker': value.ticker,
    'title': value.title,
    'venue': value.venue,
    'yesSettleCents': value.yesSettleCents,
    'basis': value.basis,
    'volumeContracts': value.volumeContracts,
    'openInterest': value.openInterest,
  };
}

