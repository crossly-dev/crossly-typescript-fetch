import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionPracticeOrderResponseQuote {
  bidCents: number;
  askCents: number;
  theoCents: number;
}

export function CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSON(json: any): CreateVaultMarketOptionPracticeOrderResponseQuote {
  return CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionPracticeOrderResponseQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bidCents': json['bidCents'],
    'askCents': json['askCents'],
    'theoCents': json['theoCents'],
  };
}

export function CreateVaultMarketOptionPracticeOrderResponseQuoteToJSON(value?: CreateVaultMarketOptionPracticeOrderResponseQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bidCents': value.bidCents,
    'askCents': value.askCents,
    'theoCents': value.theoCents,
  };
}

