import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';

export interface ListVaultMarketRfqItem {
  limitCents?: number | null;
  funding?: string | null;
  blockId?: string | null;
  failReason?: string | null;
  id: string;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  side: ListVaultMarketRfqItemSideEnum;
  quantity: number;
  status: string;
  expiresAt: string;
  createdAt: string;
  closedAt?: string | null;
}

export enum ListVaultMarketRfqItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketRfqItemFromJSON(json: any): ListVaultMarketRfqItem {
  return ListVaultMarketRfqItemFromJSONTyped(json, false);
}

export function ListVaultMarketRfqItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRfqItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'funding': !exists(json, 'funding') ? undefined : json['funding'],
    'blockId': !exists(json, 'blockId') ? undefined : json['blockId'],
    'failReason': !exists(json, 'failReason') ? undefined : json['failReason'],
    'id': json['id'],
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'side': json['side'],
    'quantity': json['quantity'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function ListVaultMarketRfqItemToJSON(value?: ListVaultMarketRfqItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limitCents': value.limitCents,
    'funding': value.funding,
    'blockId': value.blockId,
    'failReason': value.failReason,
    'id': value.id,
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'side': value.side,
    'quantity': value.quantity,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'closedAt': value.closedAt,
  };
}

