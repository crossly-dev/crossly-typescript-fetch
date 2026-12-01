import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDealerPoolsItemLegs {
  orderId: string;
  side: string;
  level: number;
  priceCents: number;
  createdAt: string;
}

export function ListVaultMarketDealerPoolsItemLegsFromJSON(json: any): ListVaultMarketDealerPoolsItemLegs {
  return ListVaultMarketDealerPoolsItemLegsFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolsItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'side': json['side'],
    'level': json['level'],
    'priceCents': json['priceCents'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketDealerPoolsItemLegsToJSON(value?: ListVaultMarketDealerPoolsItemLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'side': value.side,
    'level': value.level,
    'priceCents': value.priceCents,
    'createdAt': value.createdAt,
  };
}

