import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionContractBookResponseTrades {
  id: string;
  priceCents: number;
  qtyMilli: number;
  takerSide?: string | null;
  venue: GetVaultMarketOptionContractBookResponseTradesVenueEnum;
  at: string;
}

export enum GetVaultMarketOptionContractBookResponseTradesVenueEnum {
  Self = 'self',
  Partner = 'partner'
}

export function GetVaultMarketOptionContractBookResponseTradesFromJSON(json: any): GetVaultMarketOptionContractBookResponseTrades {
  return GetVaultMarketOptionContractBookResponseTradesFromJSONTyped(json, false);
}

export function GetVaultMarketOptionContractBookResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractBookResponseTrades {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'takerSide': !exists(json, 'takerSide') ? undefined : json['takerSide'],
    'venue': json['venue'],
    'at': json['at'],
  };
}

export function GetVaultMarketOptionContractBookResponseTradesToJSON(value?: GetVaultMarketOptionContractBookResponseTrades | null): any {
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
    'takerSide': value.takerSide,
    'venue': value.venue,
    'at': value.at,
  };
}

