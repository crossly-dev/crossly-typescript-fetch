import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareSeryTapeItem {
  id: string;
  shares: number;
  priceCents: number;
  makerSide: ListVaultMarketShareSeryTapeItemMakerSideEnum;
  takerSide: string;
  at: string;
  settled: boolean;
}

export enum ListVaultMarketShareSeryTapeItemMakerSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketShareSeryTapeItemFromJSON(json: any): ListVaultMarketShareSeryTapeItem {
  return ListVaultMarketShareSeryTapeItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeryTapeItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryTapeItem {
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

export function ListVaultMarketShareSeryTapeItemToJSON(value?: ListVaultMarketShareSeryTapeItem | null): any {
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

