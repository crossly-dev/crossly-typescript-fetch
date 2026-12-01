import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionEventResponseMarkets {
  id: string;
  ticker: string;
  title: string;
  shape: GetVaultMarketPredictionEventResponseMarketsShapeEnum;
  strike?: number | null;
  strikeLow?: number | null;
  strikeHigh?: number | null;
  status: string;
  yes: number;
  no: number;
  costCents: number;
}

export enum GetVaultMarketPredictionEventResponseMarketsShapeEnum {
  Range = 'range',
  Bucket = 'bucket',
  CloseAbove = 'close_above',
  CloseBelow = 'close_below',
  Touch = 'touch',
  Outperform = 'outperform'
}

export function GetVaultMarketPredictionEventResponseMarketsFromJSON(json: any): GetVaultMarketPredictionEventResponseMarkets {
  return GetVaultMarketPredictionEventResponseMarketsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionEventResponseMarketsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionEventResponseMarkets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ticker': json['ticker'],
    'title': json['title'],
    'shape': json['shape'],
    'strike': !exists(json, 'strike') ? undefined : json['strike'],
    'strikeLow': !exists(json, 'strikeLow') ? undefined : json['strikeLow'],
    'strikeHigh': !exists(json, 'strikeHigh') ? undefined : json['strikeHigh'],
    'status': json['status'],
    'yes': json['yes'],
    'no': json['no'],
    'costCents': json['costCents'],
  };
}

export function GetVaultMarketPredictionEventResponseMarketsToJSON(value?: GetVaultMarketPredictionEventResponseMarkets | null): any {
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
    'shape': value.shape,
    'strike': value.strike,
    'strikeLow': value.strikeLow,
    'strikeHigh': value.strikeHigh,
    'status': value.status,
    'yes': value.yes,
    'no': value.no,
    'costCents': value.costCents,
  };
}

