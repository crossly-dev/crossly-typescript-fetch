import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldFloorResponseTrades {
  id: string;
  bookKey: string;
  /**
   * The piece, its variant and grade (ASCII).
   */
  name: string;
  priceCents: number;
  /**
   * "$1,234" (ASCII).
   */
  priceText: string;
  side: GetVaultMarketWorldFloorResponseTradesSideEnum;
  /**
   * Seconds since the match, at the read.
   */
  ageS: number;
}

export enum GetVaultMarketWorldFloorResponseTradesSideEnum {
  Buy = 'buy',
  Sell = 'sell',
  Cross = 'cross'
}

export function GetVaultMarketWorldFloorResponseTradesFromJSON(json: any): GetVaultMarketWorldFloorResponseTrades {
  return GetVaultMarketWorldFloorResponseTradesFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorResponseTrades {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'name': json['name'],
    'priceCents': json['priceCents'],
    'priceText': json['priceText'],
    'side': json['side'],
    'ageS': json['ageS'],
  };
}

export function GetVaultMarketWorldFloorResponseTradesToJSON(value?: GetVaultMarketWorldFloorResponseTrades | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'name': value.name,
    'priceCents': value.priceCents,
    'priceText': value.priceText,
    'side': value.side,
    'ageS': value.ageS,
  };
}

