import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from './NameSlug.ts';

export interface ListJobShiftsItem {
  id: string;
  role: ListJobShiftsItemRoleEnum;
  title: string;
  place: NameSlug;
  startsAt: string;
  endsAt: string;
  payCents: number;
  rail: ListJobShiftsItemRailEnum;
  status: ListJobShiftsItemStatusEnum;
  /**
   * Seconds the server has seen the worker in the place, and how many count it as worked.
   */
  presentSeconds: number;
  requiredSeconds: number;
  claimedByYou: boolean;
  postedByYou: boolean;
  worker?: string | null;
  paid: boolean;
}

export enum ListJobShiftsItemRoleEnum {
  ShopStaff = 'shop_staff',
  HubHelper = 'hub_helper'
}/**
*/
export enum ListJobShiftsItemRailEnum {
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum ListJobShiftsItemStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Paid = 'paid',
  Claimed = 'claimed',
  Worked = 'worked',
  Missed = 'missed'
}

export function ListJobShiftsItemFromJSON(json: any): ListJobShiftsItem {
  return ListJobShiftsItemFromJSONTyped(json, false);
}

export function ListJobShiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobShiftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'role': json['role'],
    'title': json['title'],
    'place': NameSlugFromJSON(json['place']),
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'payCents': json['payCents'],
    'rail': json['rail'],
    'status': json['status'],
    'presentSeconds': json['presentSeconds'],
    'requiredSeconds': json['requiredSeconds'],
    'claimedByYou': json['claimedByYou'],
    'postedByYou': json['postedByYou'],
    'worker': !exists(json, 'worker') ? undefined : json['worker'],
    'paid': json['paid'],
  };
}

export function ListJobShiftsItemToJSON(value?: ListJobShiftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'role': value.role,
    'title': value.title,
    'place': NameSlugToJSON(value.place),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'payCents': value.payCents,
    'rail': value.rail,
    'status': value.status,
    'presentSeconds': value.presentSeconds,
    'requiredSeconds': value.requiredSeconds,
    'claimedByYou': value.claimedByYou,
    'postedByYou': value.postedByYou,
    'worker': value.worker,
    'paid': value.paid,
  };
}

