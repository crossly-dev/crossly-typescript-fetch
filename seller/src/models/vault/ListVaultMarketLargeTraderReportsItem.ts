import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketLargeTraderReportsItem {
  id: string;
  bookKey: string;
  name?: string | null;
  label?: string | null;
  heldUnits: number;
  sharePct: number;
  notionalCents?: number | null;
  status: string;
  action: ListVaultMarketLargeTraderReportsItemActionEnum;
  filedAt?: string | null;
  filedVia?: string | null;
  filing?: { [key: string]: any; } | null;
  reviewedAt?: string | null;
  firstFlaggedAt: string;
  lastSeenAt: string;
}

export enum ListVaultMarketLargeTraderReportsItemActionEnum {
  None = 'none',
  File = 'file',
  Amend = 'amend',
  Refile = 'refile'
}

export function ListVaultMarketLargeTraderReportsItemFromJSON(json: any): ListVaultMarketLargeTraderReportsItem {
  return ListVaultMarketLargeTraderReportsItemFromJSONTyped(json, false);
}

export function ListVaultMarketLargeTraderReportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLargeTraderReportsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'heldUnits': json['heldUnits'],
    'sharePct': json['sharePct'],
    'notionalCents': !exists(json, 'notionalCents') ? undefined : json['notionalCents'],
    'status': json['status'],
    'action': json['action'],
    'filedAt': !exists(json, 'filedAt') ? undefined : json['filedAt'],
    'filedVia': !exists(json, 'filedVia') ? undefined : json['filedVia'],
    'filing': !exists(json, 'filing') ? undefined : json['filing'],
    'reviewedAt': !exists(json, 'reviewedAt') ? undefined : json['reviewedAt'],
    'firstFlaggedAt': json['firstFlaggedAt'],
    'lastSeenAt': json['lastSeenAt'],
  };
}

export function ListVaultMarketLargeTraderReportsItemToJSON(value?: ListVaultMarketLargeTraderReportsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'heldUnits': value.heldUnits,
    'sharePct': value.sharePct,
    'notionalCents': value.notionalCents,
    'status': value.status,
    'action': value.action,
    'filedAt': value.filedAt,
    'filedVia': value.filedVia,
    'filing': value.filing,
    'reviewedAt': value.reviewedAt,
    'firstFlaggedAt': value.firstFlaggedAt,
    'lastSeenAt': value.lastSeenAt,
  };
}

