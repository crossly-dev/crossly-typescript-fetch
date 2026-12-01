import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionManageResponseConvention {
  id: string;
  title: string;
  description?: string | null;
  status: GetWorldConventionManageResponseConventionStatusEnum;
  startsAt: string;
  endsAt: string;
  opensHour: number;
  closesHour: number;
  timezone: string;
  theme: string;
  bookingMode: string;
  revenueShareBps: number;
  sellerEventId?: string | null;
  floorPlanVersion: number;
}

export enum GetWorldConventionManageResponseConventionStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Cancelled = 'cancelled',
  Open = 'open',
  Ended = 'ended'
}

export function GetWorldConventionManageResponseConventionFromJSON(json: any): GetWorldConventionManageResponseConvention {
  return GetWorldConventionManageResponseConventionFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseConventionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseConvention {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'opensHour': json['opensHour'],
    'closesHour': json['closesHour'],
    'timezone': json['timezone'],
    'theme': json['theme'],
    'bookingMode': json['bookingMode'],
    'revenueShareBps': json['revenueShareBps'],
    'sellerEventId': !exists(json, 'sellerEventId') ? undefined : json['sellerEventId'],
    'floorPlanVersion': json['floorPlanVersion'],
  };
}

export function GetWorldConventionManageResponseConventionToJSON(value?: GetWorldConventionManageResponseConvention | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'description': value.description,
    'status': value.status,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'opensHour': value.opensHour,
    'closesHour': value.closesHour,
    'timezone': value.timezone,
    'theme': value.theme,
    'bookingMode': value.bookingMode,
    'revenueShareBps': value.revenueShareBps,
    'sellerEventId': value.sellerEventId,
    'floorPlanVersion': value.floorPlanVersion,
  };
}

