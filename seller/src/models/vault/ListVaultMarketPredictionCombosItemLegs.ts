import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionCombosItemLegs {
  marketId: string;
  side: ListVaultMarketPredictionCombosItemLegsSideEnum;
  ticker?: string | null;
  title?: string | null;
  probBps?: number | null;
  outcome?: ListVaultMarketPredictionCombosItemLegsOutcomeEnum;
}

export enum ListVaultMarketPredictionCombosItemLegsSideEnum {
  No = 'no',
  Yes = 'yes'
}/**
*/
export enum ListVaultMarketPredictionCombosItemLegsOutcomeEnum {
  Void = 'void',
  No = 'no',
  Yes = 'yes'
}

export function ListVaultMarketPredictionCombosItemLegsFromJSON(json: any): ListVaultMarketPredictionCombosItemLegs {
  return ListVaultMarketPredictionCombosItemLegsFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionCombosItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCombosItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'side': json['side'],
    'ticker': !exists(json, 'ticker') ? undefined : json['ticker'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'probBps': !exists(json, 'probBps') ? undefined : json['probBps'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
  };
}

export function ListVaultMarketPredictionCombosItemLegsToJSON(value?: ListVaultMarketPredictionCombosItemLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'side': value.side,
    'ticker': value.ticker,
    'title': value.title,
    'probBps': value.probBps,
    'outcome': value.outcome,
  };
}

