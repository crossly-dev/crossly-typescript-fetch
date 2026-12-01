import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionMarketResponseTrades {
  yesPriceCents: number;
  contracts: number;
  venue: string;
  takerSide: string;
  at: string;
}

export function GetBuyerVaultMarketPredictionMarketResponseTradesFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseTrades {
  return GetBuyerVaultMarketPredictionMarketResponseTradesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseTrades {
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

export function GetBuyerVaultMarketPredictionMarketResponseTradesToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseTrades | null): any {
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

