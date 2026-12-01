import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAgentWatchesItem {
  id: string;
  bookKey: string;
  label?: string | null;
  metric: ListVaultMarketAgentWatchesItemMetricEnum;
  direction: ListVaultMarketAgentWatchesItemDirectionEnum;
  thresholdCents: number;
  lastCents?: number | null;
  status: ListVaultMarketAgentWatchesItemStatusEnum;
  firedAt?: string | null;
  firedCents?: number | null;
  sessionId?: string | null;
  createdAt: string;
  expiresAt: string;
}

export enum ListVaultMarketAgentWatchesItemMetricEnum {
  Ask = 'ask',
  Last = 'last',
  Mark = 'mark',
  Bid = 'bid'
}/**
*/
export enum ListVaultMarketAgentWatchesItemDirectionEnum {
  Above = 'above',
  Below = 'below'
}/**
*/
export enum ListVaultMarketAgentWatchesItemStatusEnum {
  Expired = 'expired',
  Live = 'live',
  Cancelled = 'cancelled',
  Fired = 'fired'
}

export function ListVaultMarketAgentWatchesItemFromJSON(json: any): ListVaultMarketAgentWatchesItem {
  return ListVaultMarketAgentWatchesItemFromJSONTyped(json, false);
}

export function ListVaultMarketAgentWatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAgentWatchesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'metric': json['metric'],
    'direction': json['direction'],
    'thresholdCents': json['thresholdCents'],
    'lastCents': !exists(json, 'lastCents') ? undefined : json['lastCents'],
    'status': json['status'],
    'firedAt': !exists(json, 'firedAt') ? undefined : json['firedAt'],
    'firedCents': !exists(json, 'firedCents') ? undefined : json['firedCents'],
    'sessionId': !exists(json, 'sessionId') ? undefined : json['sessionId'],
    'createdAt': json['createdAt'],
    'expiresAt': json['expiresAt'],
  };
}

export function ListVaultMarketAgentWatchesItemToJSON(value?: ListVaultMarketAgentWatchesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'label': value.label,
    'metric': value.metric,
    'direction': value.direction,
    'thresholdCents': value.thresholdCents,
    'lastCents': value.lastCents,
    'status': value.status,
    'firedAt': value.firedAt,
    'firedCents': value.firedCents,
    'sessionId': value.sessionId,
    'createdAt': value.createdAt,
    'expiresAt': value.expiresAt,
  };
}

