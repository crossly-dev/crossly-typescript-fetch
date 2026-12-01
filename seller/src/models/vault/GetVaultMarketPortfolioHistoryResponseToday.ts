import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPortfolioHistoryResponseToday {
  since: any | null;
  previousCents: any | null;
  changeCents: any | null;
  changeBps?: any | null;
}

export function GetVaultMarketPortfolioHistoryResponseTodayFromJSON(json: any): GetVaultMarketPortfolioHistoryResponseToday {
  return GetVaultMarketPortfolioHistoryResponseTodayFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioHistoryResponseTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponseToday {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'previousCents': json['previousCents'],
    'changeCents': json['changeCents'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
  };
}

export function GetVaultMarketPortfolioHistoryResponseTodayToJSON(value?: GetVaultMarketPortfolioHistoryResponseToday | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'previousCents': value.previousCents,
    'changeCents': value.changeCents,
    'changeBps': value.changeBps,
  };
}

