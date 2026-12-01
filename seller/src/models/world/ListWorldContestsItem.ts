import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldContestsItem {
  id: string;
  createdAt: Date;
  status: ListWorldContestsItemStatusEnum;
  ownerUserId: string;
  endsAt: Date;
  startsAt: Date;
  feeCents?: number | null;
  settledAt?: Date | null;
  gamePlace: string;
  gameObject: string;
  entryMode: ListWorldContestsItemEntryModeEnum;
  scoreOrder: ListWorldContestsItemScoreOrderEnum;
}

export enum ListWorldContestsItemStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Settled = 'settled'
}/**
*/
export enum ListWorldContestsItemEntryModeEnum {
  Free = 'free',
  Paid = 'paid',
  Sponsored = 'sponsored'
}/**
*/
export enum ListWorldContestsItemScoreOrderEnum {
  Asc = 'asc',
  Desc = 'desc'
}

export function ListWorldContestsItemFromJSON(json: any): ListWorldContestsItem {
  return ListWorldContestsItemFromJSONTyped(json, false);
}

export function ListWorldContestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldContestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'ownerUserId': json['ownerUserId'],
    'endsAt': (new Date(json['endsAt'])),
    'startsAt': (new Date(json['startsAt'])),
    'feeCents': !exists(json, 'feeCents') ? undefined : json['feeCents'],
    'settledAt': !exists(json, 'settledAt') ? undefined : (json['settledAt'] === null ? null : new Date(json['settledAt'])),
    'gamePlace': json['gamePlace'],
    'gameObject': json['gameObject'],
    'entryMode': json['entryMode'],
    'scoreOrder': json['scoreOrder'],
  };
}

export function ListWorldContestsItemToJSON(value?: ListWorldContestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'ownerUserId': value.ownerUserId,
    'endsAt': (value.endsAt.toISOString()),
    'startsAt': (value.startsAt.toISOString()),
    'feeCents': value.feeCents,
    'settledAt': value.settledAt === undefined ? undefined : (value.settledAt === null ? null : value.settledAt.toISOString()),
    'gamePlace': value.gamePlace,
    'gameObject': value.gameObject,
    'entryMode': value.entryMode,
    'scoreOrder': value.scoreOrder,
  };
}

