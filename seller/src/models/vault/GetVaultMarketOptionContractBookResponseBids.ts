import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionContractBookResponseBids {
  priceCents: number;
  qtyMilli: number;
  orders: number;
}

export function GetVaultMarketOptionContractBookResponseBidsFromJSON(json: any): GetVaultMarketOptionContractBookResponseBids {
  return GetVaultMarketOptionContractBookResponseBidsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionContractBookResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractBookResponseBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'orders': json['orders'],
  };
}

export function GetVaultMarketOptionContractBookResponseBidsToJSON(value?: GetVaultMarketOptionContractBookResponseBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'orders': value.orders,
  };
}

