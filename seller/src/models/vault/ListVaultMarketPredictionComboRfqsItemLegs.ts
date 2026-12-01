import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionComboRfqsItemLegs {
  marketId: string;
  side: ListVaultMarketPredictionComboRfqsItemLegsSideEnum;
  ticker?: string | null;
  title?: string | null;
  probBps?: number | null;
}

export enum ListVaultMarketPredictionComboRfqsItemLegsSideEnum {
  No = 'no',
  Yes = 'yes'
}

export function ListVaultMarketPredictionComboRfqsItemLegsFromJSON(json: any): ListVaultMarketPredictionComboRfqsItemLegs {
  return ListVaultMarketPredictionComboRfqsItemLegsFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionComboRfqsItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionComboRfqsItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'side': json['side'],
    'ticker': !exists(json, 'ticker') ? undefined : json['ticker'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'probBps': !exists(json, 'probBps') ? undefined : json['probBps'],
  };
}

export function ListVaultMarketPredictionComboRfqsItemLegsToJSON(value?: ListVaultMarketPredictionComboRfqsItemLegs | null): any {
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
  };
}

