import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldJobResponseDataMineShifts {
  id: string;
  role: GetWorldJobResponseDataMineShiftsRoleEnum;
  title: string;
  place: { [key: string]: any; };
  startsAt: string;
  endsAt: string;
  payCents: number;
  rail: GetWorldJobResponseDataMineShiftsRailEnum;
  status: GetWorldJobResponseDataMineShiftsStatusEnum;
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

export enum GetWorldJobResponseDataMineShiftsRoleEnum {
  ShopStaff = 'shop_staff',
  HubHelper = 'hub_helper'
}/**
*/
export enum GetWorldJobResponseDataMineShiftsRailEnum {
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum GetWorldJobResponseDataMineShiftsStatusEnum {
  Cancelled = 'cancelled',
  Open = 'open',
  Paid = 'paid',
  Claimed = 'claimed',
  Worked = 'worked',
  Missed = 'missed'
}

export function GetWorldJobResponseDataMineShiftsFromJSON(json: any): GetWorldJobResponseDataMineShifts {
  return GetWorldJobResponseDataMineShiftsFromJSONTyped(json, false);
}

export function GetWorldJobResponseDataMineShiftsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponseDataMineShifts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'role': json['role'],
    'title': json['title'],
    'place': json['place'],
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

export function GetWorldJobResponseDataMineShiftsToJSON(value?: GetWorldJobResponseDataMineShifts | null): any {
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
    'place': value.place,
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

