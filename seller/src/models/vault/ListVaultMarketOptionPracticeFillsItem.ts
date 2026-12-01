import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionPracticeFillsItem {
  id: string;
  orderId: string;
  contractId: string;
  side: ListVaultMarketOptionPracticeFillsItemSideEnum;
  priceCents: number;
  qtyMilli: number;
  source: string;
  at: string;
}

export enum ListVaultMarketOptionPracticeFillsItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketOptionPracticeFillsItemFromJSON(json: any): ListVaultMarketOptionPracticeFillsItem {
  return ListVaultMarketOptionPracticeFillsItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionPracticeFillsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionPracticeFillsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'orderId': json['orderId'],
    'contractId': json['contractId'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'source': json['source'],
    'at': json['at'],
  };
}

export function ListVaultMarketOptionPracticeFillsItemToJSON(value?: ListVaultMarketOptionPracticeFillsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'orderId': value.orderId,
    'contractId': value.contractId,
    'side': value.side,
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'source': value.source,
    'at': value.at,
  };
}

