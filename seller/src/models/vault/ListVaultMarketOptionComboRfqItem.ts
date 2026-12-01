import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketOptionCombosItemLegs,
  ListVaultMarketOptionCombosItemLegsFromJSON,
  ListVaultMarketOptionCombosItemLegsFromJSONTyped,
  ListVaultMarketOptionCombosItemLegsToJSON,
} from './ListVaultMarketOptionCombosItemLegs.ts';

export interface ListVaultMarketOptionComboRfqItem {
  id: string;
  createdAt: Date;
  expiresAt: Date;
  status: ListVaultMarketOptionComboRfqItemStatusEnum;
  closedAt?: Date | null;
  seriesId: string;
  holderAccountId?: string | null;
  side: ListVaultMarketOptionComboRfqItemSideEnum;
  strategy: string;
  comboKey: string;
  legs: Array<ListVaultMarketOptionCombosItemLegs>;
  qtyMilli: number;
  limitCents?: number | null;
  requesterUserId: string;
  comboFillId?: string | null;
}

export enum ListVaultMarketOptionComboRfqItemStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Filled = 'filled'
}/**
*/
export enum ListVaultMarketOptionComboRfqItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function ListVaultMarketOptionComboRfqItemFromJSON(json: any): ListVaultMarketOptionComboRfqItem {
  return ListVaultMarketOptionComboRfqItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionComboRfqItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionComboRfqItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'expiresAt': (new Date(json['expiresAt'])),
    'status': json['status'],
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'seriesId': json['seriesId'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
    'side': json['side'],
    'strategy': json['strategy'],
    'comboKey': json['comboKey'],
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketOptionCombosItemLegsFromJSON)),
    'qtyMilli': json['qtyMilli'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'requesterUserId': json['requesterUserId'],
    'comboFillId': !exists(json, 'comboFillId') ? undefined : json['comboFillId'],
  };
}

export function ListVaultMarketOptionComboRfqItemToJSON(value?: ListVaultMarketOptionComboRfqItem | null): any {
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
    'seriesId': value.seriesId,
    'holderAccountId': value.holderAccountId,
    'side': value.side,
    'strategy': value.strategy,
    'comboKey': value.comboKey,
    'legs': ((value.legs as Array<any>).map(ListVaultMarketOptionCombosItemLegsToJSON)),
    'qtyMilli': value.qtyMilli,
    'limitCents': value.limitCents,
    'requesterUserId': value.requesterUserId,
    'comboFillId': value.comboFillId,
  };
}

