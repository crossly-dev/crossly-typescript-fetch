import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkMineResponseDataShiftsPlace,
  GetWorldWorkMineResponseDataShiftsPlaceFromJSON,
  GetWorldWorkMineResponseDataShiftsPlaceFromJSONTyped,
  GetWorldWorkMineResponseDataShiftsPlaceToJSON,
} from './GetWorldWorkMineResponseDataShiftsPlace.ts';
import {
  GetWorldWorkMineResponseDataShiftsShift,
  GetWorldWorkMineResponseDataShiftsShiftFromJSON,
  GetWorldWorkMineResponseDataShiftsShiftFromJSONTyped,
  GetWorldWorkMineResponseDataShiftsShiftToJSON,
} from './GetWorldWorkMineResponseDataShiftsShift.ts';
import {
  UserIdName,
  UserIdNameFromJSON,
  UserIdNameFromJSONTyped,
  UserIdNameToJSON,
} from '../common/UserIdName.ts';

export interface ListWorldStaffShiftsItem {
  worker: UserIdName;
  id: string;
  status: string;
  shift: GetWorldWorkMineResponseDataShiftsShift;
  place: GetWorldWorkMineResponseDataShiftsPlace;
  postingId?: string | null;
  employer: string;
  presentSeconds: number;
  checkedInAt?: string | null;
  checkedOutAt?: string | null;
  payCents?: number | null;
  paid: boolean;
  payFailure?: string | null;
}

export function ListWorldStaffShiftsItemFromJSON(json: any): ListWorldStaffShiftsItem {
  return ListWorldStaffShiftsItemFromJSONTyped(json, false);
}

export function ListWorldStaffShiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffShiftsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'worker': UserIdNameFromJSON(json['worker']),
    'id': json['id'],
    'status': json['status'],
    'shift': GetWorldWorkMineResponseDataShiftsShiftFromJSON(json['shift']),
    'place': GetWorldWorkMineResponseDataShiftsPlaceFromJSON(json['place']),
    'postingId': !exists(json, 'postingId') ? undefined : json['postingId'],
    'employer': json['employer'],
    'presentSeconds': json['presentSeconds'],
    'checkedInAt': !exists(json, 'checkedInAt') ? undefined : json['checkedInAt'],
    'checkedOutAt': !exists(json, 'checkedOutAt') ? undefined : json['checkedOutAt'],
    'payCents': !exists(json, 'payCents') ? undefined : json['payCents'],
    'paid': json['paid'],
    'payFailure': !exists(json, 'payFailure') ? undefined : json['payFailure'],
  };
}

export function ListWorldStaffShiftsItemToJSON(value?: ListWorldStaffShiftsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'worker': UserIdNameToJSON(value.worker),
    'id': value.id,
    'status': value.status,
    'shift': GetWorldWorkMineResponseDataShiftsShiftToJSON(value.shift),
    'place': GetWorldWorkMineResponseDataShiftsPlaceToJSON(value.place),
    'postingId': value.postingId,
    'employer': value.employer,
    'presentSeconds': value.presentSeconds,
    'checkedInAt': value.checkedInAt,
    'checkedOutAt': value.checkedOutAt,
    'payCents': value.payCents,
    'paid': value.paid,
    'payFailure': value.payFailure,
  };
}

