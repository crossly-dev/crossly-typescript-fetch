import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseTape {
  id: string;
  shares: number;
  priceCents: number;
  makerSide: GetBuyerVaultMarketShareSeryResponseTapeMakerSideEnum;
  takerSide: string;
  at: string;
  settled: boolean;
}

export enum GetBuyerVaultMarketShareSeryResponseTapeMakerSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetBuyerVaultMarketShareSeryResponseTapeFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseTape {
  return GetBuyerVaultMarketShareSeryResponseTapeFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseTapeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseTape {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shares': json['shares'],
    'priceCents': json['priceCents'],
    'makerSide': json['makerSide'],
    'takerSide': json['takerSide'],
    'at': json['at'],
    'settled': json['settled'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseTapeToJSON(value?: GetBuyerVaultMarketShareSeryResponseTape | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shares': value.shares,
    'priceCents': value.priceCents,
    'makerSide': value.makerSide,
    'takerSide': value.takerSide,
    'at': value.at,
    'settled': value.settled,
  };
}

