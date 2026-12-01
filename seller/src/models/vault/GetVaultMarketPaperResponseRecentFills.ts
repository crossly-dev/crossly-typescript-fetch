import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPaperResponseRecentFills {
  name?: string | null;
  id: string;
  orderId: string;
  bookKey: string;
  side: GetVaultMarketPaperResponseRecentFillsSideEnum;
  quantity: number;
  priceCents: number;
  feeCents: number;
  liquidity: string;
  source: string;
  filledAt: string;
  playMoney: boolean;
}

export enum GetVaultMarketPaperResponseRecentFillsSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketPaperResponseRecentFillsFromJSON(json: any): GetVaultMarketPaperResponseRecentFills {
  return GetVaultMarketPaperResponseRecentFillsFromJSONTyped(json, false);
}

export function GetVaultMarketPaperResponseRecentFillsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseRecentFills {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'id': json['id'],
    'orderId': json['orderId'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'priceCents': json['priceCents'],
    'feeCents': json['feeCents'],
    'liquidity': json['liquidity'],
    'source': json['source'],
    'filledAt': json['filledAt'],
    'playMoney': json['playMoney'],
  };
}

export function GetVaultMarketPaperResponseRecentFillsToJSON(value?: GetVaultMarketPaperResponseRecentFills | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'id': value.id,
    'orderId': value.orderId,
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'priceCents': value.priceCents,
    'feeCents': value.feeCents,
    'liquidity': value.liquidity,
    'source': value.source,
    'filledAt': value.filledAt,
    'playMoney': value.playMoney,
  };
}

