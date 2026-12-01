import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseDepthBids {
  priceCents: number;
  shares: number;
  orders: number;
}

export function GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseDepthBids {
  return GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseDepthBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseDepthBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'shares': json['shares'],
    'orders': json['orders'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseDepthBidsToJSON(value?: GetBuyerVaultMarketShareSeryResponseDepthBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'shares': value.shares,
    'orders': value.orders,
  };
}

