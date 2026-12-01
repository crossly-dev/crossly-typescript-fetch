import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionPracticeOrderResponseQuote,
  CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSON,
  CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSONTyped,
  CreateVaultMarketOptionPracticeOrderResponseQuoteToJSON,
} from './CreateVaultMarketOptionPracticeOrderResponseQuote.ts';
import {
  ListVaultMarketOptionPracticeOrdersItem,
  ListVaultMarketOptionPracticeOrdersItemFromJSON,
  ListVaultMarketOptionPracticeOrdersItemFromJSONTyped,
  ListVaultMarketOptionPracticeOrdersItemToJSON,
} from './ListVaultMarketOptionPracticeOrdersItem.ts';

export interface CreateVaultMarketOptionPracticeOrderResponse {
  order: ListVaultMarketOptionPracticeOrdersItem;
  practice: boolean;
  quote: CreateVaultMarketOptionPracticeOrderResponseQuote;
}

export function CreateVaultMarketOptionPracticeOrderResponseFromJSON(json: any): CreateVaultMarketOptionPracticeOrderResponse {
  return CreateVaultMarketOptionPracticeOrderResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionPracticeOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionPracticeOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': ListVaultMarketOptionPracticeOrdersItemFromJSON(json['order']),
    'practice': json['practice'],
    'quote': CreateVaultMarketOptionPracticeOrderResponseQuoteFromJSON(json['quote']),
  };
}

export function CreateVaultMarketOptionPracticeOrderResponseToJSON(value?: CreateVaultMarketOptionPracticeOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': ListVaultMarketOptionPracticeOrdersItemToJSON(value.order),
    'practice': value.practice,
    'quote': CreateVaultMarketOptionPracticeOrderResponseQuoteToJSON(value.quote),
  };
}

