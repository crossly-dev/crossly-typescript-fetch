import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionResponseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  description?: string | null;
  status: CreateWorldConventionResponseDataStatusEnum;
  storefrontId?: string | null;
  title: string;
  endsAt: Date;
  startsAt: Date;
  timezone: string;
  categorySlug?: string | null;
  theme: string;
  sellerEventId?: string | null;
  sceneId: string;
  hostUserId: string;
  entryModel: CreateWorldConventionResponseDataEntryModelEnum;
  entryFeeCents?: number | null;
  revenueShareBps?: number | null;
  tableCount: number;
  venueBookingId?: string | null;
  opensHour: number;
  closesHour: number;
  floorPlanVersion: number;
  bookingMode: string;
  walkIns: number;
}

export enum CreateWorldConventionResponseDataStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Cancelled = 'cancelled',
  Open = 'open',
  Ended = 'ended'
}/**
*/
export enum CreateWorldConventionResponseDataEntryModelEnum {
  Free = 'free',
  Fee = 'fee',
  Invite = 'invite',
  RevenueShare = 'revenue_share'
}

export function CreateWorldConventionResponseDataFromJSON(json: any): CreateWorldConventionResponseData {
  return CreateWorldConventionResponseDataFromJSONTyped(json, false);
}

export function CreateWorldConventionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'title': json['title'],
    'endsAt': (new Date(json['endsAt'])),
    'startsAt': (new Date(json['startsAt'])),
    'timezone': json['timezone'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'theme': json['theme'],
    'sellerEventId': !exists(json, 'sellerEventId') ? undefined : json['sellerEventId'],
    'sceneId': json['sceneId'],
    'hostUserId': json['hostUserId'],
    'entryModel': json['entryModel'],
    'entryFeeCents': !exists(json, 'entryFeeCents') ? undefined : json['entryFeeCents'],
    'revenueShareBps': !exists(json, 'revenueShareBps') ? undefined : json['revenueShareBps'],
    'tableCount': json['tableCount'],
    'venueBookingId': !exists(json, 'venueBookingId') ? undefined : json['venueBookingId'],
    'opensHour': json['opensHour'],
    'closesHour': json['closesHour'],
    'floorPlanVersion': json['floorPlanVersion'],
    'bookingMode': json['bookingMode'],
    'walkIns': json['walkIns'],
  };
}

export function CreateWorldConventionResponseDataToJSON(value?: CreateWorldConventionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'description': value.description,
    'status': value.status,
    'storefrontId': value.storefrontId,
    'title': value.title,
    'endsAt': (value.endsAt.toISOString()),
    'startsAt': (value.startsAt.toISOString()),
    'timezone': value.timezone,
    'categorySlug': value.categorySlug,
    'theme': value.theme,
    'sellerEventId': value.sellerEventId,
    'sceneId': value.sceneId,
    'hostUserId': value.hostUserId,
    'entryModel': value.entryModel,
    'entryFeeCents': value.entryFeeCents,
    'revenueShareBps': value.revenueShareBps,
    'tableCount': value.tableCount,
    'venueBookingId': value.venueBookingId,
    'opensHour': value.opensHour,
    'closesHour': value.closesHour,
    'floorPlanVersion': value.floorPlanVersion,
    'bookingMode': value.bookingMode,
    'walkIns': value.walkIns,
  };
}

