import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketBlocksItemOrder {
  bookKey: string;
  side: ListVaultMarketBlocksItemOrderSideEnum;
  quantity: number;
  filledQuantity: number;
  avgFillCents?: number | null;
  status: string;
  limitCents?: number | null;
}

export enum ListVaultMarketBlocksItemOrderSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketBlocksItemOrderFromJSON(json: any): ListVaultMarketBlocksItemOrder {
  return ListVaultMarketBlocksItemOrderFromJSONTyped(json, false);
}

export function ListVaultMarketBlocksItemOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksItemOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'filledQuantity': json['filledQuantity'],
    'avgFillCents': !exists(json, 'avgFillCents') ? undefined : json['avgFillCents'],
    'status': json['status'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
  };
}

export function ListVaultMarketBlocksItemOrderToJSON(value?: ListVaultMarketBlocksItemOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'filledQuantity': value.filledQuantity,
    'avgFillCents': value.avgFillCents,
    'status': value.status,
    'limitCents': value.limitCents,
  };
}

