import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionPracticeOrdersItem {
  id: string;
  contractId: string;
  side: ListVaultMarketOptionPracticeOrdersItemSideEnum;
  priceCents: number;
  qtyMilli: number;
  filledMilli: number;
  tif: ListVaultMarketOptionPracticeOrdersItemTifEnum;
  quoteMode: ListVaultMarketOptionPracticeOrdersItemQuoteModeEnum;
  iv?: number | null;
  status: string;
  cancelReason?: string | null;
  createdAt: string;
}

export enum ListVaultMarketOptionPracticeOrdersItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum ListVaultMarketOptionPracticeOrdersItemTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}/**
*/
export enum ListVaultMarketOptionPracticeOrdersItemQuoteModeEnum {
  Price = 'price',
  Iv = 'iv'
}

export function ListVaultMarketOptionPracticeOrdersItemFromJSON(json: any): ListVaultMarketOptionPracticeOrdersItem {
  return ListVaultMarketOptionPracticeOrdersItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionPracticeOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionPracticeOrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'contractId': json['contractId'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'filledMilli': json['filledMilli'],
    'tif': json['tif'],
    'quoteMode': json['quoteMode'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'status': json['status'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketOptionPracticeOrdersItemToJSON(value?: ListVaultMarketOptionPracticeOrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'contractId': value.contractId,
    'side': value.side,
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'filledMilli': value.filledMilli,
    'tif': value.tif,
    'quoteMode': value.quoteMode,
    'iv': value.iv,
    'status': value.status,
    'cancelReason': value.cancelReason,
    'createdAt': value.createdAt,
  };
}

