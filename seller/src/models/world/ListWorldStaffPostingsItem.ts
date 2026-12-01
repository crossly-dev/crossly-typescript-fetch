import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffPostingsItemShifts,
  ListWorldStaffPostingsItemShiftsFromJSON,
  ListWorldStaffPostingsItemShiftsFromJSONTyped,
  ListWorldStaffPostingsItemShiftsToJSON,
} from './ListWorldStaffPostingsItemShifts.ts';
import {
  PenaltyRepStrikesToBlock,
  PenaltyRepStrikesToBlockFromJSON,
  PenaltyRepStrikesToBlockFromJSONTyped,
  PenaltyRepStrikesToBlockToJSON,
} from '../common/PenaltyRepStrikesToBlock.ts';
import {
  WorldStaffPostingResponseDataAutoApprove,
  WorldStaffPostingResponseDataAutoApproveFromJSON,
  WorldStaffPostingResponseDataAutoApproveFromJSONTyped,
  WorldStaffPostingResponseDataAutoApproveToJSON,
} from '../common/WorldStaffPostingResponseDataAutoApprove.ts';
import {
  WorldStaffPostingResponseDataBreaks,
  WorldStaffPostingResponseDataBreaksFromJSON,
  WorldStaffPostingResponseDataBreaksFromJSONTyped,
  WorldStaffPostingResponseDataBreaksToJSON,
} from '../common/WorldStaffPostingResponseDataBreaks.ts';
import {
  WorldStaffPostingResponseDataCheckIn,
  WorldStaffPostingResponseDataCheckInFromJSON,
  WorldStaffPostingResponseDataCheckInFromJSONTyped,
  WorldStaffPostingResponseDataCheckInToJSON,
} from '../common/WorldStaffPostingResponseDataCheckIn.ts';
import {
  WorldStaffPostingResponseDataPay,
  WorldStaffPostingResponseDataPayFromJSON,
  WorldStaffPostingResponseDataPayFromJSONTyped,
  WorldStaffPostingResponseDataPayToJSON,
} from '../common/WorldStaffPostingResponseDataPay.ts';
import {
  WorldStaffPostingResponseDataRecurrence,
  WorldStaffPostingResponseDataRecurrenceFromJSON,
  WorldStaffPostingResponseDataRecurrenceFromJSONTyped,
  WorldStaffPostingResponseDataRecurrenceToJSON,
} from '../common/WorldStaffPostingResponseDataRecurrence.ts';
import {
  WorldStaffPostingResponseDataTarget,
  WorldStaffPostingResponseDataTargetFromJSON,
  WorldStaffPostingResponseDataTargetFromJSONTyped,
  WorldStaffPostingResponseDataTargetToJSON,
} from '../common/WorldStaffPostingResponseDataTarget.ts';
import {
  WorldStaffPostingResponseDataWhitelist,
  WorldStaffPostingResponseDataWhitelistFromJSON,
  WorldStaffPostingResponseDataWhitelistFromJSONTyped,
  WorldStaffPostingResponseDataWhitelistToJSON,
} from '../common/WorldStaffPostingResponseDataWhitelist.ts';

export interface ListWorldStaffPostingsItem {
  shifts: Array<ListWorldStaffPostingsItemShifts>;
  id: string;
  storefrontId?: string | null;
  target: WorldStaffPostingResponseDataTarget;
  role: string;
  title: string;
  description?: string | null;
  visibility: ListWorldStaffPostingsItemVisibilityEnum;
  pay: WorldStaffPostingResponseDataPay;
  timezone: string;
  recurrence: WorldStaffPostingResponseDataRecurrence;
  startsAt: string;
  endsAt: string;
  whitelist: WorldStaffPostingResponseDataWhitelist;
  blacklist: Array<string>;
  minWorkerRep?: number | null;
  requiredBadges: Array<string>;
  maxStaff: number;
  autoApprove: WorldStaffPostingResponseDataAutoApprove;
  breaks?: WorldStaffPostingResponseDataBreaks | null;
  checkIn: WorldStaffPostingResponseDataCheckIn;
  noShow: PenaltyRepStrikesToBlock;
  notes?: string | null;
  status: ListWorldStaffPostingsItemStatusEnum;
  createdAt: string;
}

export enum ListWorldStaffPostingsItemVisibilityEnum {
  Private = 'private',
  Public = 'public'
}/**
*/
export enum ListWorldStaffPostingsItemStatusEnum {
  Paused = 'paused',
  Open = 'open',
  Closed = 'closed'
}

export function ListWorldStaffPostingsItemFromJSON(json: any): ListWorldStaffPostingsItem {
  return ListWorldStaffPostingsItemFromJSONTyped(json, false);
}

export function ListWorldStaffPostingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPostingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shifts': ((json['shifts'] as Array<any>).map(ListWorldStaffPostingsItemShiftsFromJSON)),
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'target': WorldStaffPostingResponseDataTargetFromJSON(json['target']),
    'role': json['role'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'visibility': json['visibility'],
    'pay': WorldStaffPostingResponseDataPayFromJSON(json['pay']),
    'timezone': json['timezone'],
    'recurrence': WorldStaffPostingResponseDataRecurrenceFromJSON(json['recurrence']),
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'whitelist': WorldStaffPostingResponseDataWhitelistFromJSON(json['whitelist']),
    'blacklist': json['blacklist'],
    'minWorkerRep': !exists(json, 'minWorkerRep') ? undefined : json['minWorkerRep'],
    'requiredBadges': json['requiredBadges'],
    'maxStaff': json['maxStaff'],
    'autoApprove': WorldStaffPostingResponseDataAutoApproveFromJSON(json['autoApprove']),
    'breaks': !exists(json, 'breaks') ? undefined : WorldStaffPostingResponseDataBreaksFromJSON(json['breaks']),
    'checkIn': WorldStaffPostingResponseDataCheckInFromJSON(json['checkIn']),
    'noShow': PenaltyRepStrikesToBlockFromJSON(json['noShow']),
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldStaffPostingsItemToJSON(value?: ListWorldStaffPostingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shifts': ((value.shifts as Array<any>).map(ListWorldStaffPostingsItemShiftsToJSON)),
    'id': value.id,
    'storefrontId': value.storefrontId,
    'target': WorldStaffPostingResponseDataTargetToJSON(value.target),
    'role': value.role,
    'title': value.title,
    'description': value.description,
    'visibility': value.visibility,
    'pay': WorldStaffPostingResponseDataPayToJSON(value.pay),
    'timezone': value.timezone,
    'recurrence': WorldStaffPostingResponseDataRecurrenceToJSON(value.recurrence),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'whitelist': WorldStaffPostingResponseDataWhitelistToJSON(value.whitelist),
    'blacklist': value.blacklist,
    'minWorkerRep': value.minWorkerRep,
    'requiredBadges': value.requiredBadges,
    'maxStaff': value.maxStaff,
    'autoApprove': WorldStaffPostingResponseDataAutoApproveToJSON(value.autoApprove),
    'breaks': WorldStaffPostingResponseDataBreaksToJSON(value.breaks),
    'checkIn': WorldStaffPostingResponseDataCheckInToJSON(value.checkIn),
    'noShow': PenaltyRepStrikesToBlockToJSON(value.noShow),
    'notes': value.notes,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

