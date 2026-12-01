import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionPositionCloseAllResponseResultsItem {
  marketId: string;
  title: string;
  ok: boolean;
  order: any | null;
  error: any | null;
}

export function CreateVaultMarketPredictionPositionCloseAllResponseResultsItemFromJSON(json: any): CreateVaultMarketPredictionPositionCloseAllResponseResultsItem {
  return CreateVaultMarketPredictionPositionCloseAllResponseResultsItemFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionPositionCloseAllResponseResultsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionPositionCloseAllResponseResultsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'title': json['title'],
    'ok': json['ok'],
    'order': json['order'],
    'error': json['error'],
  };
}

export function CreateVaultMarketPredictionPositionCloseAllResponseResultsItemToJSON(value?: CreateVaultMarketPredictionPositionCloseAllResponseResultsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'title': value.title,
    'ok': value.ok,
    'order': value.order,
    'error': value.error,
  };
}

