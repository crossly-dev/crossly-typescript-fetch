import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionAlertsItem {
  id: string;
  marketId: string;
  title: string;
  levelPercent: number;
  direction: string;
  firedAt?: string | null;
}

export function ListVaultMarketPredictionAlertsItemFromJSON(json: any): ListVaultMarketPredictionAlertsItem {
  return ListVaultMarketPredictionAlertsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionAlertsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': json['marketId'],
    'title': json['title'],
    'levelPercent': json['levelPercent'],
    'direction': json['direction'],
    'firedAt': !exists(json, 'firedAt') ? undefined : json['firedAt'],
  };
}

export function ListVaultMarketPredictionAlertsItemToJSON(value?: ListVaultMarketPredictionAlertsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'marketId': value.marketId,
    'title': value.title,
    'levelPercent': value.levelPercent,
    'direction': value.direction,
    'firedAt': value.firedAt,
  };
}

