import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPaperFillsItem {
  id: string;
  orderId: string;
  bookKey: string;
  side: ListVaultMarketPaperFillsItemSideEnum;
  quantity: number;
  priceCents: number;
  feeCents: number;
  liquidity: string;
  source: string;
  filledAt: string;
  playMoney: boolean;
}

export enum ListVaultMarketPaperFillsItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketPaperFillsItemFromJSON(json: any): ListVaultMarketPaperFillsItem {
  return ListVaultMarketPaperFillsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPaperFillsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperFillsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListVaultMarketPaperFillsItemToJSON(value?: ListVaultMarketPaperFillsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

