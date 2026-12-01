import { exists, mapValues } from '../../runtime.ts';
import {
  ListLayawaysItemSchedule,
  ListLayawaysItemScheduleFromJSON,
  ListLayawaysItemScheduleFromJSONTyped,
  ListLayawaysItemScheduleToJSON,
} from './ListLayawaysItemSchedule.ts';

export interface ListLayawaysItem {
  id: string;
  purchaseId: string;
  status: string;
  title: string;
  slug?: string | null;
  imageUrl: string;
  priceCents: number;
  depositCents: number;
  paidCents: number;
  remainingCents: number;
  nextDueAt?: string | null;
  finalDueAt: string;
  lastError?: string | null;
  cancelFeeCents: number;
  paidInFullAt?: string | null;
  cancelledAt?: string | null;
  schedule: Array<ListLayawaysItemSchedule>;
}

export function ListLayawaysItemFromJSON(json: any): ListLayawaysItem {
  return ListLayawaysItemFromJSONTyped(json, false);
}

export function ListLayawaysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLayawaysItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purchaseId': json['purchaseId'],
    'status': json['status'],
    'title': json['title'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'imageUrl': json['imageUrl'],
    'priceCents': json['priceCents'],
    'depositCents': json['depositCents'],
    'paidCents': json['paidCents'],
    'remainingCents': json['remainingCents'],
    'nextDueAt': !exists(json, 'nextDueAt') ? undefined : json['nextDueAt'],
    'finalDueAt': json['finalDueAt'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'cancelFeeCents': json['cancelFeeCents'],
    'paidInFullAt': !exists(json, 'paidInFullAt') ? undefined : json['paidInFullAt'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : json['cancelledAt'],
    'schedule': ((json['schedule'] as Array<any>).map(ListLayawaysItemScheduleFromJSON)),
  };
}

export function ListLayawaysItemToJSON(value?: ListLayawaysItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'purchaseId': value.purchaseId,
    'status': value.status,
    'title': value.title,
    'slug': value.slug,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'depositCents': value.depositCents,
    'paidCents': value.paidCents,
    'remainingCents': value.remainingCents,
    'nextDueAt': value.nextDueAt,
    'finalDueAt': value.finalDueAt,
    'lastError': value.lastError,
    'cancelFeeCents': value.cancelFeeCents,
    'paidInFullAt': value.paidInFullAt,
    'cancelledAt': value.cancelledAt,
    'schedule': ((value.schedule as Array<any>).map(ListLayawaysItemScheduleToJSON)),
  };
}

