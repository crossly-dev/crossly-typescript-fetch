import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionMakerQuoteResponseQuotes {
  marketId: string;
  error?: string | null;
}

export function CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSON(json: any): CreateVaultMarketPredictionMakerQuoteResponseQuotes {
  return CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionMakerQuoteResponseQuotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionMakerQuoteResponseQuotes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateVaultMarketPredictionMakerQuoteResponseQuotesToJSON(value?: CreateVaultMarketPredictionMakerQuoteResponseQuotes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'error': value.error,
  };
}

