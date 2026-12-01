import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingEventCancelResponseDataWorldRef,
  CreateBrandingEventCancelResponseDataWorldRefFromJSON,
  CreateBrandingEventCancelResponseDataWorldRefFromJSONTyped,
  CreateBrandingEventCancelResponseDataWorldRefToJSON,
} from './CreateBrandingEventCancelResponseDataWorldRef.ts';

export interface CreateBrandingEventCancelResponseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  description?: string | null;
  status: string;
  slug: string;
  storefrontId?: string | null;
  kind: string;
  capacity?: number | null;
  title: string;
  endsAt?: Date | null;
  cancelledAt?: Date | null;
  sellerUserId: string;
  seriesId?: string | null;
  config: { [key: string]: any; };
  coverImageUrl?: string | null;
  viewCount: number;
  startsAt: Date;
  listingIds: Array<string>;
  liveStreamId?: string | null;
  timezone?: string | null;
  notifiedAt?: Date | null;
  discountCodeId?: string | null;
  cancelReason?: string | null;
  locationType: string;
  locationText?: string | null;
  locationUrl?: string | null;
  rsvpEnabled: boolean;
  featureOnStorefront: boolean;
  notifyFollowers: boolean;
  recurrence?: { [key: string]: any; } | null;
  cohostUserIds: Array<string>;
  ticketingEnabled: boolean;
  checkInEnabled: boolean;
  worldConfig?: { [key: string]: any; } | null;
  worldRef?: CreateBrandingEventCancelResponseDataWorldRef | null;
  remindersSent: Array<number>;
}

export function CreateBrandingEventCancelResponseDataFromJSON(json: any): CreateBrandingEventCancelResponseData {
  return CreateBrandingEventCancelResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingEventCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCancelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'slug': json['slug'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'kind': json['kind'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'title': json['title'],
    'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'sellerUserId': json['sellerUserId'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'config': json['config'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'viewCount': json['viewCount'],
    'startsAt': (new Date(json['startsAt'])),
    'listingIds': json['listingIds'],
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'notifiedAt': !exists(json, 'notifiedAt') ? undefined : (json['notifiedAt'] === null ? null : new Date(json['notifiedAt'])),
    'discountCodeId': !exists(json, 'discountCodeId') ? undefined : json['discountCodeId'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'locationType': json['locationType'],
    'locationText': !exists(json, 'locationText') ? undefined : json['locationText'],
    'locationUrl': !exists(json, 'locationUrl') ? undefined : json['locationUrl'],
    'rsvpEnabled': json['rsvpEnabled'],
    'featureOnStorefront': json['featureOnStorefront'],
    'notifyFollowers': json['notifyFollowers'],
    'recurrence': !exists(json, 'recurrence') ? undefined : json['recurrence'],
    'cohostUserIds': json['cohostUserIds'],
    'ticketingEnabled': json['ticketingEnabled'],
    'checkInEnabled': json['checkInEnabled'],
    'worldConfig': !exists(json, 'worldConfig') ? undefined : json['worldConfig'],
    'worldRef': !exists(json, 'worldRef') ? undefined : CreateBrandingEventCancelResponseDataWorldRefFromJSON(json['worldRef']),
    'remindersSent': json['remindersSent'],
  };
}

export function CreateBrandingEventCancelResponseDataToJSON(value?: CreateBrandingEventCancelResponseData | null): any {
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
    'slug': value.slug,
    'storefrontId': value.storefrontId,
    'kind': value.kind,
    'capacity': value.capacity,
    'title': value.title,
    'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'sellerUserId': value.sellerUserId,
    'seriesId': value.seriesId,
    'config': value.config,
    'coverImageUrl': value.coverImageUrl,
    'viewCount': value.viewCount,
    'startsAt': (value.startsAt.toISOString()),
    'listingIds': value.listingIds,
    'liveStreamId': value.liveStreamId,
    'timezone': value.timezone,
    'notifiedAt': value.notifiedAt === undefined ? undefined : (value.notifiedAt === null ? null : value.notifiedAt.toISOString()),
    'discountCodeId': value.discountCodeId,
    'cancelReason': value.cancelReason,
    'locationType': value.locationType,
    'locationText': value.locationText,
    'locationUrl': value.locationUrl,
    'rsvpEnabled': value.rsvpEnabled,
    'featureOnStorefront': value.featureOnStorefront,
    'notifyFollowers': value.notifyFollowers,
    'recurrence': value.recurrence,
    'cohostUserIds': value.cohostUserIds,
    'ticketingEnabled': value.ticketingEnabled,
    'checkInEnabled': value.checkInEnabled,
    'worldConfig': value.worldConfig,
    'worldRef': CreateBrandingEventCancelResponseDataWorldRefToJSON(value.worldRef),
    'remindersSent': value.remindersSent,
  };
}

