import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketResponseTrades {
  yesPriceCents: number;
  contracts: number;
  venue: string;
  takerSide: string;
  at: string;
}

export function GetVaultMarketPredictionMarketResponseTradesFromJSON(json: any): GetVaultMarketPredictionMarketResponseTrades {
  return GetVaultMarketPredictionMarketResponseTradesFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponseTrades {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'yesPriceCents': json['yesPriceCents'],
    'contracts': json['contracts'],
    'venue': json['venue'],
    'takerSide': json['takerSide'],
    'at': json['at'],
  };
}

export function GetVaultMarketPredictionMarketResponseTradesToJSON(value?: GetVaultMarketPredictionMarketResponseTrades | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'yesPriceCents': value.yesPriceCents,
    'contracts': value.contracts,
    'venue': value.venue,
    'takerSide': value.takerSide,
    'at': value.at,
  };
}

