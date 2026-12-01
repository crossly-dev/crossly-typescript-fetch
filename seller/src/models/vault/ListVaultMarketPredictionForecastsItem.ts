import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionForecastsItem {
  marketId: string;
  title: string;
  probabilityBps: number;
  note?: string | null;
  updatedAt: string;
  marketStatus: string;
  outcome?: string | null;
}

export function ListVaultMarketPredictionForecastsItemFromJSON(json: any): ListVaultMarketPredictionForecastsItem {
  return ListVaultMarketPredictionForecastsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionForecastsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionForecastsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'title': json['title'],
    'probabilityBps': json['probabilityBps'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'updatedAt': json['updatedAt'],
    'marketStatus': json['marketStatus'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
  };
}

export function ListVaultMarketPredictionForecastsItemToJSON(value?: ListVaultMarketPredictionForecastsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'title': value.title,
    'probabilityBps': value.probabilityBps,
    'note': value.note,
    'updatedAt': value.updatedAt,
    'marketStatus': value.marketStatus,
    'outcome': value.outcome,
  };
}

