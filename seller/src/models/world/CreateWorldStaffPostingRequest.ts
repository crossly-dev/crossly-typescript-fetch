import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldStaffPostingRequestAutoApprove,
  CreateWorldStaffPostingRequestAutoApproveFromJSON,
  CreateWorldStaffPostingRequestAutoApproveFromJSONTyped,
  CreateWorldStaffPostingRequestAutoApproveToJSON,
} from './CreateWorldStaffPostingRequestAutoApprove.ts';
import {
  CreateWorldStaffPostingRequestPay,
  CreateWorldStaffPostingRequestPayFromJSON,
  CreateWorldStaffPostingRequestPayFromJSONTyped,
  CreateWorldStaffPostingRequestPayToJSON,
} from './CreateWorldStaffPostingRequestPay.ts';
import {
  CreateWorldStaffPostingRequestRecurrence,
  CreateWorldStaffPostingRequestRecurrenceFromJSON,
  CreateWorldStaffPostingRequestRecurrenceFromJSONTyped,
  CreateWorldStaffPostingRequestRecurrenceToJSON,
} from './CreateWorldStaffPostingRequestRecurrence.ts';
import {
  CreateWorldStaffPostingRequestWhitelist,
  CreateWorldStaffPostingRequestWhitelistFromJSON,
  CreateWorldStaffPostingRequestWhitelistFromJSONTyped,
  CreateWorldStaffPostingRequestWhitelistToJSON,
} from './CreateWorldStaffPostingRequestWhitelist.ts';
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

export interface CreateWorldStaffPostingRequest {
  targetKind: CreateWorldStaffPostingRequestTargetKindEnum;
  targetId: string;
  role: CreateWorldStaffPostingRequestRoleEnum;
  title: string;
  visibility: CreateWorldStaffPostingRequestVisibilityEnum;
  pay: CreateWorldStaffPostingRequestPay;
  timezone: string;
  recurrence: CreateWorldStaffPostingRequestRecurrence;
  startsAt: string;
  endsAt: string;
  maxStaff: number;
  description?: string | null;
  whitelist?: CreateWorldStaffPostingRequestWhitelist;
  blacklist?: Array<string>;
  minWorkerRep?: number | null;
  requiredBadges?: Array<string>;
  autoApprove?: CreateWorldStaffPostingRequestAutoApprove;
  breaks?: WorldStaffPostingResponseDataBreaks | null;
  checkIn?: WorldStaffPostingResponseDataCheckIn;
  noShow?: PenaltyRepStrikesToBlock;
  notes?: string | null;
}

export enum CreateWorldStaffPostingRequestTargetKindEnum {
  Showroom = 'showroom',
  Convention = 'convention',
  Stall = 'stall'
}/**
*/
export enum CreateWorldStaffPostingRequestRoleEnum {
  Host = 'host',
  Stock = 'stock',
  Floor = 'floor',
  Appraiser = 'appraiser',
  Greeter = 'greeter',
  Cashier = 'cashier',
  Stylist = 'stylist',
  Security = 'security'
}/**
*/
export enum CreateWorldStaffPostingRequestVisibilityEnum {
  Private = 'private',
  Public = 'public'
}

export function CreateWorldStaffPostingRequestFromJSON(json: any): CreateWorldStaffPostingRequest {
  return CreateWorldStaffPostingRequestFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'targetKind': json['targetKind'],
    'targetId': json['targetId'],
    'role': json['role'],
    'title': json['title'],
    'visibility': json['visibility'],
    'pay': CreateWorldStaffPostingRequestPayFromJSON(json['pay']),
    'timezone': json['timezone'],
    'recurrence': CreateWorldStaffPostingRequestRecurrenceFromJSON(json['recurrence']),
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'maxStaff': json['maxStaff'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'whitelist': !exists(json, 'whitelist') ? undefined : CreateWorldStaffPostingRequestWhitelistFromJSON(json['whitelist']),
    'blacklist': !exists(json, 'blacklist') ? undefined : json['blacklist'],
    'minWorkerRep': !exists(json, 'minWorkerRep') ? undefined : json['minWorkerRep'],
    'requiredBadges': !exists(json, 'requiredBadges') ? undefined : json['requiredBadges'],
    'autoApprove': !exists(json, 'autoApprove') ? undefined : CreateWorldStaffPostingRequestAutoApproveFromJSON(json['autoApprove']),
    'breaks': !exists(json, 'breaks') ? undefined : WorldStaffPostingResponseDataBreaksFromJSON(json['breaks']),
    'checkIn': !exists(json, 'checkIn') ? undefined : WorldStaffPostingResponseDataCheckInFromJSON(json['checkIn']),
    'noShow': !exists(json, 'noShow') ? undefined : PenaltyRepStrikesToBlockFromJSON(json['noShow']),
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateWorldStaffPostingRequestToJSON(value?: CreateWorldStaffPostingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'targetKind': value.targetKind,
    'targetId': value.targetId,
    'role': value.role,
    'title': value.title,
    'visibility': value.visibility,
    'pay': CreateWorldStaffPostingRequestPayToJSON(value.pay),
    'timezone': value.timezone,
    'recurrence': CreateWorldStaffPostingRequestRecurrenceToJSON(value.recurrence),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'maxStaff': value.maxStaff,
    'description': value.description,
    'whitelist': CreateWorldStaffPostingRequestWhitelistToJSON(value.whitelist),
    'blacklist': value.blacklist,
    'minWorkerRep': value.minWorkerRep,
    'requiredBadges': value.requiredBadges,
    'autoApprove': CreateWorldStaffPostingRequestAutoApproveToJSON(value.autoApprove),
    'breaks': WorldStaffPostingResponseDataBreaksToJSON(value.breaks),
    'checkIn': WorldStaffPostingResponseDataCheckInToJSON(value.checkIn),
    'noShow': PenaltyRepStrikesToBlockToJSON(value.noShow),
    'notes': value.notes,
  };
}

