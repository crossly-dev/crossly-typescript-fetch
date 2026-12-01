import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketMidpointItem {
  id: string;
  bookKey: string;
  side: ListVaultMarketMidpointItemSideEnum;
  quantity: number;
  minQuantity: number;
  filledQuantity: number;
  limitCents?: number | null;
  funding: string;
  status: string;
  expiresAt: string;
  createdAt: string;
}

export enum ListVaultMarketMidpointItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketMidpointItemFromJSON(json: any): ListVaultMarketMidpointItem {
  return ListVaultMarketMidpointItemFromJSONTyped(json, false);
}

export function ListVaultMarketMidpointItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMidpointItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'quantity': json['quantity'],
    'minQuantity': json['minQuantity'],
    'filledQuantity': json['filledQuantity'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'funding': json['funding'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketMidpointItemToJSON(value?: ListVaultMarketMidpointItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'side': value.side,
    'quantity': value.quantity,
    'minQuantity': value.minQuantity,
    'filledQuantity': value.filledQuantity,
    'limitCents': value.limitCents,
    'funding': value.funding,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
  };
}

