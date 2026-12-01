import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkMineResponseDataApplicationsPosting {
  id: string;
  storefrontId?: string | null;
  target: { [key: string]: any; };
  role: string;
  title: string;
  description?: string | null;
  visibility: GetWorldWorkMineResponseDataApplicationsPostingVisibilityEnum;
  pay: { [key: string]: any; };
  timezone: string;
  recurrence: { [key: string]: any; };
  startsAt: string;
  endsAt: string;
  whitelist: { [key: string]: any; };
  blacklist: Array<string>;
  minWorkerRep?: number | null;
  requiredBadges: Array<string>;
  maxStaff: number;
  autoApprove: { [key: string]: any; };
  breaks?: { [key: string]: any; } | null;
  checkIn: { [key: string]: any; };
  noShow: { [key: string]: any; };
  notes?: string | null;
  status: GetWorldWorkMineResponseDataApplicationsPostingStatusEnum;
  createdAt: string;
}

export enum GetWorldWorkMineResponseDataApplicationsPostingVisibilityEnum {
  Private = 'private',
  Public = 'public'
}/**
*/
export enum GetWorldWorkMineResponseDataApplicationsPostingStatusEnum {
  Paused = 'paused',
  Open = 'open',
  Closed = 'closed'
}

export function GetWorldWorkMineResponseDataApplicationsPostingFromJSON(json: any): GetWorldWorkMineResponseDataApplicationsPosting {
  return GetWorldWorkMineResponseDataApplicationsPostingFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataApplicationsPostingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataApplicationsPosting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'target': json['target'],
    'role': json['role'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'visibility': json['visibility'],
    'pay': json['pay'],
    'timezone': json['timezone'],
    'recurrence': json['recurrence'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'whitelist': json['whitelist'],
    'blacklist': json['blacklist'],
    'minWorkerRep': !exists(json, 'minWorkerRep') ? undefined : json['minWorkerRep'],
    'requiredBadges': json['requiredBadges'],
    'maxStaff': json['maxStaff'],
    'autoApprove': json['autoApprove'],
    'breaks': !exists(json, 'breaks') ? undefined : json['breaks'],
    'checkIn': json['checkIn'],
    'noShow': json['noShow'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function GetWorldWorkMineResponseDataApplicationsPostingToJSON(value?: GetWorldWorkMineResponseDataApplicationsPosting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'target': value.target,
    'role': value.role,
    'title': value.title,
    'description': value.description,
    'visibility': value.visibility,
    'pay': value.pay,
    'timezone': value.timezone,
    'recurrence': value.recurrence,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'whitelist': value.whitelist,
    'blacklist': value.blacklist,
    'minWorkerRep': value.minWorkerRep,
    'requiredBadges': value.requiredBadges,
    'maxStaff': value.maxStaff,
    'autoApprove': value.autoApprove,
    'breaks': value.breaks,
    'checkIn': value.checkIn,
    'noShow': value.noShow,
    'notes': value.notes,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

