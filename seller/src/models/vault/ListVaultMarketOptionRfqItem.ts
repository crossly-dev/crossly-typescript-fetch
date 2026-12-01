import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionRfqItem {
  id: string;
  createdAt: Date;
  expiresAt: Date;
  status: ListVaultMarketOptionRfqItemStatusEnum;
  closedAt?: Date | null;
  side: ListVaultMarketOptionRfqItemSideEnum;
  qtyMilli: number;
  filledMilli: number;
  contractId: string;
  limitCents?: number | null;
  requesterUserId: string;
}

export enum ListVaultMarketOptionRfqItemStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Filled = 'filled'
}/**
*/
export enum ListVaultMarketOptionRfqItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketOptionRfqItemFromJSON(json: any): ListVaultMarketOptionRfqItem {
  return ListVaultMarketOptionRfqItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionRfqItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionRfqItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'expiresAt': (new Date(json['expiresAt'])),
    'status': json['status'],
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'side': json['side'],
    'qtyMilli': json['qtyMilli'],
    'filledMilli': json['filledMilli'],
    'contractId': json['contractId'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'requesterUserId': json['requesterUserId'],
  };
}

export function ListVaultMarketOptionRfqItemToJSON(value?: ListVaultMarketOptionRfqItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'expiresAt': (value.expiresAt.toISOString()),
    'status': value.status,
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'side': value.side,
    'qtyMilli': value.qtyMilli,
    'filledMilli': value.filledMilli,
    'contractId': value.contractId,
    'limitCents': value.limitCents,
    'requesterUserId': value.requesterUserId,
  };
}

