import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketTradeResponseItems {
  seq: number;
  yesPriceCents: number;
  noPriceCents: number;
  contracts: number;
  takerSide: string;
  venue: string;
  playMoney: boolean;
  kind: string;
  at: string;
}

export function GetVaultMarketPredictionMarketTradeResponseItemsFromJSON(json: any): GetVaultMarketPredictionMarketTradeResponseItems {
  return GetVaultMarketPredictionMarketTradeResponseItemsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketTradeResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketTradeResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'yesPriceCents': json['yesPriceCents'],
    'noPriceCents': json['noPriceCents'],
    'contracts': json['contracts'],
    'takerSide': json['takerSide'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'kind': json['kind'],
    'at': json['at'],
  };
}

export function GetVaultMarketPredictionMarketTradeResponseItemsToJSON(value?: GetVaultMarketPredictionMarketTradeResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'yesPriceCents': value.yesPriceCents,
    'noPriceCents': value.noPriceCents,
    'contracts': value.contracts,
    'takerSide': value.takerSide,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'kind': value.kind,
    'at': value.at,
  };
}

