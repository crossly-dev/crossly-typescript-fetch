import { exists, mapValues } from '../../runtime.ts';
import {
  TypeId2,
  TypeId2FromJSON,
  TypeId2FromJSONTyped,
  TypeId2ToJSON,
} from '../common/TypeId2.ts';

export interface UpdateEventRequest {
  kind?: UpdateEventRequestKindEnum;
  title?: string;
  description?: string | null;
  coverImageUrl?: string | null;
  startsAt?: string;
  endsAt?: string | null;
  locationType?: UpdateEventRequestLocationTypeEnum;
  locationText?: string | null;
  locationUrl?: string | null;
  rsvpEnabled?: boolean;
  capacity?: number | null;
  listingIds?: Array<string>;
  liveStreamId?: string | null;
  dropRef?: TypeId2 | null;
  discountCodeId?: string | null;
  featureOnStorefront?: boolean;
  notifyFollowers?: boolean;
  /**
   * A World type's own settings (its configZ in shared branding/event-types.ts); refused on a standard kind.
   */
  worldConfig?: { [key: string]: any; };
}

export enum UpdateEventRequestKindEnum {
  Sale = 'sale',
  Other = 'other',
  Drop = 'drop',
  LiveShow = 'live_show',
  Party = 'party',
  Launch = 'launch',
  PackBreak = 'pack_break',
  ScavengerHunt = 'scavenger_hunt',
  Convention = 'convention',
  Meetup = 'meetup',
  PopUp = 'pop_up',
  Workshop = 'workshop'
}/**
*/
export enum UpdateEventRequestLocationTypeEnum {
  Online = 'online',
  World = 'world',
  InPerson = 'in_person'
}

export function UpdateEventRequestFromJSON(json: any): UpdateEventRequest {
  return UpdateEventRequestFromJSONTyped(json, false);
}

export function UpdateEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'locationType': !exists(json, 'locationType') ? undefined : json['locationType'],
    'locationText': !exists(json, 'locationText') ? undefined : json['locationText'],
    'locationUrl': !exists(json, 'locationUrl') ? undefined : json['locationUrl'],
    'rsvpEnabled': !exists(json, 'rsvpEnabled') ? undefined : json['rsvpEnabled'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'dropRef': !exists(json, 'dropRef') ? undefined : TypeId2FromJSON(json['dropRef']),
    'discountCodeId': !exists(json, 'discountCodeId') ? undefined : json['discountCodeId'],
    'featureOnStorefront': !exists(json, 'featureOnStorefront') ? undefined : json['featureOnStorefront'],
    'notifyFollowers': !exists(json, 'notifyFollowers') ? undefined : json['notifyFollowers'],
    'worldConfig': !exists(json, 'worldConfig') ? undefined : json['worldConfig'],
  };
}

export function UpdateEventRequestToJSON(value?: UpdateEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'locationType': value.locationType,
    'locationText': value.locationText,
    'locationUrl': value.locationUrl,
    'rsvpEnabled': value.rsvpEnabled,
    'capacity': value.capacity,
    'listingIds': value.listingIds,
    'liveStreamId': value.liveStreamId,
    'dropRef': TypeId2ToJSON(value.dropRef),
    'discountCodeId': value.discountCodeId,
    'featureOnStorefront': value.featureOnStorefront,
    'notifyFollowers': value.notifyFollowers,
    'worldConfig': value.worldConfig,
  };
}

