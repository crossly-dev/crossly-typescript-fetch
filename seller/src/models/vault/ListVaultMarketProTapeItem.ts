import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketProTapeItem {
  id: string;
  priceCents: number;
  makerSide?: string | null;
  takerSide?: string | null;
  at: string;
}

export function ListVaultMarketProTapeItemFromJSON(json: any): ListVaultMarketProTapeItem {
  return ListVaultMarketProTapeItemFromJSONTyped(json, false);
}

export function ListVaultMarketProTapeItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProTapeItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'makerSide': !exists(json, 'makerSide') ? undefined : json['makerSide'],
    'takerSide': !exists(json, 'takerSide') ? undefined : json['takerSide'],
    'at': json['at'],
  };
}

export function ListVaultMarketProTapeItemToJSON(value?: ListVaultMarketProTapeItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'priceCents': value.priceCents,
    'makerSide': value.makerSide,
    'takerSide': value.takerSide,
    'at': value.at,
  };
}

