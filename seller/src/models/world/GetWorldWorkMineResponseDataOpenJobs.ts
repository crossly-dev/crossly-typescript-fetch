import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkMineResponseDataOpenJobsEmployer,
  GetWorldWorkMineResponseDataOpenJobsEmployerFromJSON,
  GetWorldWorkMineResponseDataOpenJobsEmployerFromJSONTyped,
  GetWorldWorkMineResponseDataOpenJobsEmployerToJSON,
} from './GetWorldWorkMineResponseDataOpenJobsEmployer.ts';
import {
  GetWorldWorkMineResponseDataOpenJobsMyApplication,
  GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSON,
  GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSONTyped,
  GetWorldWorkMineResponseDataOpenJobsMyApplicationToJSON,
} from './GetWorldWorkMineResponseDataOpenJobsMyApplication.ts';
import {
  GetWorldWorkMineResponseDataOpenJobsNextShift,
  GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSON,
  GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSONTyped,
  GetWorldWorkMineResponseDataOpenJobsNextShiftToJSON,
} from './GetWorldWorkMineResponseDataOpenJobsNextShift.ts';
import {
  PenaltyRepStrikesToBlock,
  PenaltyRepStrikesToBlockFromJSON,
  PenaltyRepStrikesToBlockFromJSONTyped,
  PenaltyRepStrikesToBlockToJSON,
} from '../common/PenaltyRepStrikesToBlock.ts';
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

export interface GetWorldWorkMineResponseDataOpenJobs {
  employer: GetWorldWorkMineResponseDataOpenJobsEmployer;
  nextShift?: GetWorldWorkMineResponseDataOpenJobsNextShift | null;
  openSeats: number;
  myApplication?: GetWorldWorkMineResponseDataOpenJobsMyApplication | null;
  id: string;
  createdAt: string;
  description?: string | null;
  status: GetWorldWorkMineResponseDataOpenJobsStatusEnum;
  storefrontId?: string | null;
  role: string;
  title: string;
  endsAt: string;
  visibility: GetWorldWorkMineResponseDataOpenJobsVisibilityEnum;
  target: WorldStaffPostingResponseDataTarget;
  startsAt: string;
  timezone: string;
  recurrence: WorldStaffPostingResponseDataRecurrence;
  checkIn: WorldStaffPostingResponseDataCheckIn;
  breaks?: WorldStaffPostingResponseDataBreaks | null;
  pay: WorldStaffPostingResponseDataPay;
  noShow: PenaltyRepStrikesToBlock;
  minWorkerRep?: number | null;
  requiredBadges: Array<string>;
  maxStaff: number;
}

export enum GetWorldWorkMineResponseDataOpenJobsStatusEnum {
  Paused = 'paused',
  Open = 'open',
  Closed = 'closed'
}/**
*/
export enum GetWorldWorkMineResponseDataOpenJobsVisibilityEnum {
  Private = 'private',
  Public = 'public'
}

export function GetWorldWorkMineResponseDataOpenJobsFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobs {
  return GetWorldWorkMineResponseDataOpenJobsFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataOpenJobsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'employer': GetWorldWorkMineResponseDataOpenJobsEmployerFromJSON(json['employer']),
    'nextShift': !exists(json, 'nextShift') ? undefined : GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSON(json['nextShift']),
    'openSeats': json['openSeats'],
    'myApplication': !exists(json, 'myApplication') ? undefined : GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSON(json['myApplication']),
    'id': json['id'],
    'createdAt': json['createdAt'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'role': json['role'],
    'title': json['title'],
    'endsAt': json['endsAt'],
    'visibility': json['visibility'],
    'target': WorldStaffPostingResponseDataTargetFromJSON(json['target']),
    'startsAt': json['startsAt'],
    'timezone': json['timezone'],
    'recurrence': WorldStaffPostingResponseDataRecurrenceFromJSON(json['recurrence']),
    'checkIn': WorldStaffPostingResponseDataCheckInFromJSON(json['checkIn']),
    'breaks': !exists(json, 'breaks') ? undefined : WorldStaffPostingResponseDataBreaksFromJSON(json['breaks']),
    'pay': WorldStaffPostingResponseDataPayFromJSON(json['pay']),
    'noShow': PenaltyRepStrikesToBlockFromJSON(json['noShow']),
    'minWorkerRep': !exists(json, 'minWorkerRep') ? undefined : json['minWorkerRep'],
    'requiredBadges': json['requiredBadges'],
    'maxStaff': json['maxStaff'],
  };
}

export function GetWorldWorkMineResponseDataOpenJobsToJSON(value?: GetWorldWorkMineResponseDataOpenJobs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'employer': GetWorldWorkMineResponseDataOpenJobsEmployerToJSON(value.employer),
    'nextShift': GetWorldWorkMineResponseDataOpenJobsNextShiftToJSON(value.nextShift),
    'openSeats': value.openSeats,
    'myApplication': GetWorldWorkMineResponseDataOpenJobsMyApplicationToJSON(value.myApplication),
    'id': value.id,
    'createdAt': value.createdAt,
    'description': value.description,
    'status': value.status,
    'storefrontId': value.storefrontId,
    'role': value.role,
    'title': value.title,
    'endsAt': value.endsAt,
    'visibility': value.visibility,
    'target': WorldStaffPostingResponseDataTargetToJSON(value.target),
    'startsAt': value.startsAt,
    'timezone': value.timezone,
    'recurrence': WorldStaffPostingResponseDataRecurrenceToJSON(value.recurrence),
    'checkIn': WorldStaffPostingResponseDataCheckInToJSON(value.checkIn),
    'breaks': WorldStaffPostingResponseDataBreaksToJSON(value.breaks),
    'pay': WorldStaffPostingResponseDataPayToJSON(value.pay),
    'noShow': PenaltyRepStrikesToBlockToJSON(value.noShow),
    'minWorkerRep': value.minWorkerRep,
    'requiredBadges': value.requiredBadges,
    'maxStaff': value.maxStaff,
  };
}

