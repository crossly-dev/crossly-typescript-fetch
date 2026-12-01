import { exists, mapValues } from '../../runtime.ts';
import {
  TypeId2,
  TypeId2FromJSON,
  TypeId2FromJSONTyped,
  TypeId2ToJSON,
} from '../common/TypeId2.ts';

export interface DeleteEventResponseDataEvent {
  id: string;
  slug: string;
  kind: string;
  title: string;
  description?: string | null;
  coverImageUrl?: string | null;
  startsAt: string;
  endsAt?: string | null;
  locationType: string;
  locationText?: string | null;
  locationUrl?: string | null;
  status: string;
  phase: DeleteEventResponseDataEventPhaseEnum;
  rsvpEnabled: boolean;
  capacity?: number | null;
  listingIds: Array<string>;
  liveStreamId?: string | null;
  dropRef?: TypeId2 | null;
  discountCodeId?: string | null;
  featureOnStorefront: boolean;
  notifyFollowers: boolean;
  notifiedAt?: string | null;
  viewCount: number;
  goingCount: number;
  interestedCount: number;
  createdAt: string;
  updatedAt: string;
}

export enum DeleteEventResponseDataEventPhaseEnum {
  Live = 'live',
  Upcoming = 'upcoming',
  Ended = 'ended'
}

export function DeleteEventResponseDataEventFromJSON(json: any): DeleteEventResponseDataEvent {
  return DeleteEventResponseDataEventFromJSONTyped(json, false);
}

export function DeleteEventResponseDataEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteEventResponseDataEvent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'kind': json['kind'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'startsAt': json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'locationType': json['locationType'],
    'locationText': !exists(json, 'locationText') ? undefined : json['locationText'],
    'locationUrl': !exists(json, 'locationUrl') ? undefined : json['locationUrl'],
    'status': json['status'],
    'phase': json['phase'],
    'rsvpEnabled': json['rsvpEnabled'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'listingIds': json['listingIds'],
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'dropRef': !exists(json, 'dropRef') ? undefined : TypeId2FromJSON(json['dropRef']),
    'discountCodeId': !exists(json, 'discountCodeId') ? undefined : json['discountCodeId'],
    'featureOnStorefront': json['featureOnStorefront'],
    'notifyFollowers': json['notifyFollowers'],
    'notifiedAt': !exists(json, 'notifiedAt') ? undefined : json['notifiedAt'],
    'viewCount': json['viewCount'],
    'goingCount': json['goingCount'],
    'interestedCount': json['interestedCount'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function DeleteEventResponseDataEventToJSON(value?: DeleteEventResponseDataEvent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'kind': value.kind,
    'title': value.title,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'locationType': value.locationType,
    'locationText': value.locationText,
    'locationUrl': value.locationUrl,
    'status': value.status,
    'phase': value.phase,
    'rsvpEnabled': value.rsvpEnabled,
    'capacity': value.capacity,
    'listingIds': value.listingIds,
    'liveStreamId': value.liveStreamId,
    'dropRef': TypeId2ToJSON(value.dropRef),
    'discountCodeId': value.discountCodeId,
    'featureOnStorefront': value.featureOnStorefront,
    'notifyFollowers': value.notifyFollowers,
    'notifiedAt': value.notifiedAt,
    'viewCount': value.viewCount,
    'goingCount': value.goingCount,
    'interestedCount': value.interestedCount,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

