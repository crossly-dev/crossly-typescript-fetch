import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';

export interface ListVaultMarketInstantExitHistoryItem {
  key?: CreateVaultMarketMmLpResponseKey | null;
  createdAt: string;
  id: string;
  userId: string;
  status: string;
  orderId?: string | null;
  vaultItemId?: string | null;
  bookKey: string;
  markCents?: number | null;
  quotedCents: number;
  filledCents?: number | null;
}

export function ListVaultMarketInstantExitHistoryItemFromJSON(json: any): ListVaultMarketInstantExitHistoryItem {
  return ListVaultMarketInstantExitHistoryItemFromJSONTyped(json, false);
}

export function ListVaultMarketInstantExitHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketInstantExitHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'createdAt': json['createdAt'],
    'id': json['id'],
    'userId': json['userId'],
    'status': json['status'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'quotedCents': json['quotedCents'],
    'filledCents': !exists(json, 'filledCents') ? undefined : json['filledCents'],
  };
}

export function ListVaultMarketInstantExitHistoryItemToJSON(value?: ListVaultMarketInstantExitHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'createdAt': value.createdAt,
    'id': value.id,
    'userId': value.userId,
    'status': value.status,
    'orderId': value.orderId,
    'vaultItemId': value.vaultItemId,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'quotedCents': value.quotedCents,
    'filledCents': value.filledCents,
  };
}

