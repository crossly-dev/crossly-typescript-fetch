import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketResponseBookBids {
  priceCents: number;
  contracts: number;
  orders: number;
}

export function GetVaultMarketPredictionMarketResponseBookBidsFromJSON(json: any): GetVaultMarketPredictionMarketResponseBookBids {
  return GetVaultMarketPredictionMarketResponseBookBidsFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketResponseBookBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponseBookBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'contracts': json['contracts'],
    'orders': json['orders'],
  };
}

export function GetVaultMarketPredictionMarketResponseBookBidsToJSON(value?: GetVaultMarketPredictionMarketResponseBookBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'contracts': value.contracts,
    'orders': value.orders,
  };
}

