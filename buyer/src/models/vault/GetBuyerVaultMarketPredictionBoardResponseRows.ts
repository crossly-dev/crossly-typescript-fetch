import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionBoardResponseRows {
  id: string;
  ticker: string;
  title: string;
  expiryDay: string;
  probabilityBps?: number | null;
  label: string;
  practice: boolean;
  volumeContracts: number;
  status: string;
}

export function GetBuyerVaultMarketPredictionBoardResponseRowsFromJSON(json: any): GetBuyerVaultMarketPredictionBoardResponseRows {
  return GetBuyerVaultMarketPredictionBoardResponseRowsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionBoardResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionBoardResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ticker': json['ticker'],
    'title': json['title'],
    'expiryDay': json['expiryDay'],
    'probabilityBps': !exists(json, 'probabilityBps') ? undefined : json['probabilityBps'],
    'label': json['label'],
    'practice': json['practice'],
    'volumeContracts': json['volumeContracts'],
    'status': json['status'],
  };
}

export function GetBuyerVaultMarketPredictionBoardResponseRowsToJSON(value?: GetBuyerVaultMarketPredictionBoardResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'ticker': value.ticker,
    'title': value.title,
    'expiryDay': value.expiryDay,
    'probabilityBps': value.probabilityBps,
    'label': value.label,
    'practice': value.practice,
    'volumeContracts': value.volumeContracts,
    'status': value.status,
  };
}

