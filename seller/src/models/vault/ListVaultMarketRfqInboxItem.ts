import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';
import {
  ListVaultMarketRfqInboxItemMyAnswer,
  ListVaultMarketRfqInboxItemMyAnswerFromJSON,
  ListVaultMarketRfqInboxItemMyAnswerFromJSONTyped,
  ListVaultMarketRfqInboxItemMyAnswerToJSON,
} from './ListVaultMarketRfqInboxItemMyAnswer.ts';

export interface ListVaultMarketRfqInboxItem {
  invitedAs: string;
  myAnswer?: ListVaultMarketRfqInboxItemMyAnswer | null;
  limitCents?: number | null;
  funding?: string | null;
  blockId?: string | null;
  failReason?: string | null;
  id: string;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  side: ListVaultMarketRfqInboxItemSideEnum;
  quantity: number;
  status: string;
  expiresAt: string;
  createdAt: string;
  closedAt?: string | null;
}

export enum ListVaultMarketRfqInboxItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketRfqInboxItemFromJSON(json: any): ListVaultMarketRfqInboxItem {
  return ListVaultMarketRfqInboxItemFromJSONTyped(json, false);
}

export function ListVaultMarketRfqInboxItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketRfqInboxItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invitedAs': json['invitedAs'],
    'myAnswer': !exists(json, 'myAnswer') ? undefined : ListVaultMarketRfqInboxItemMyAnswerFromJSON(json['myAnswer']),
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

export function ListVaultMarketRfqInboxItemToJSON(value?: ListVaultMarketRfqInboxItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invitedAs': value.invitedAs,
    'myAnswer': ListVaultMarketRfqInboxItemMyAnswerToJSON(value.myAnswer),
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

