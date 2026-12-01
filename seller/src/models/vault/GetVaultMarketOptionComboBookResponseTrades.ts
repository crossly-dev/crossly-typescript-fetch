import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionComboBookResponseTrades {
  id: string;
  priceCents: number;
  qtyMilli: number;
  route: GetVaultMarketOptionComboBookResponseTradesRouteEnum;
  at: string;
}

export enum GetVaultMarketOptionComboBookResponseTradesRouteEnum {
  Rfq = 'rfq',
  ComboBook = 'combo_book',
  Legged = 'legged'
}

export function GetVaultMarketOptionComboBookResponseTradesFromJSON(json: any): GetVaultMarketOptionComboBookResponseTrades {
  return GetVaultMarketOptionComboBookResponseTradesFromJSONTyped(json, false);
}

export function GetVaultMarketOptionComboBookResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionComboBookResponseTrades {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'route': json['route'],
    'at': json['at'],
  };
}

export function GetVaultMarketOptionComboBookResponseTradesToJSON(value?: GetVaultMarketOptionComboBookResponseTrades | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'route': value.route,
    'at': value.at,
  };
}

