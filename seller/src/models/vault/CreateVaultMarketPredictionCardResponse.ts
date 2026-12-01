import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionCardResponseAmounts,
  CreateVaultMarketPredictionCardResponseAmountsFromJSON,
  CreateVaultMarketPredictionCardResponseAmountsFromJSONTyped,
  CreateVaultMarketPredictionCardResponseAmountsToJSON,
} from './CreateVaultMarketPredictionCardResponseAmounts.ts';

export interface CreateVaultMarketPredictionCardResponse {
  id: string;
  title: string;
  ticker: string;
  side: string;
  outcome?: string | null;
  expiryDay: string;
  practice: boolean;
  headline: string;
  handle?: string | null;
  showAmounts: boolean;
  amounts?: CreateVaultMarketPredictionCardResponseAmounts | null;
  revoked: boolean;
  createdAt: string;
  url: string;
}

export function CreateVaultMarketPredictionCardResponseFromJSON(json: any): CreateVaultMarketPredictionCardResponse {
  return CreateVaultMarketPredictionCardResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'ticker': json['ticker'],
    'side': json['side'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'expiryDay': json['expiryDay'],
    'practice': json['practice'],
    'headline': json['headline'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'showAmounts': json['showAmounts'],
    'amounts': !exists(json, 'amounts') ? undefined : CreateVaultMarketPredictionCardResponseAmountsFromJSON(json['amounts']),
    'revoked': json['revoked'],
    'createdAt': json['createdAt'],
    'url': json['url'],
  };
}

export function CreateVaultMarketPredictionCardResponseToJSON(value?: CreateVaultMarketPredictionCardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'ticker': value.ticker,
    'side': value.side,
    'outcome': value.outcome,
    'expiryDay': value.expiryDay,
    'practice': value.practice,
    'headline': value.headline,
    'handle': value.handle,
    'showAmounts': value.showAmounts,
    'amounts': CreateVaultMarketPredictionCardResponseAmountsToJSON(value.amounts),
    'revoked': value.revoked,
    'createdAt': value.createdAt,
    'url': value.url,
  };
}

