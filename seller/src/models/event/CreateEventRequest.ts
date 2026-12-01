import { exists, mapValues } from '../../runtime.ts';
import {
  TypeId2,
  TypeId2FromJSON,
  TypeId2FromJSONTyped,
  TypeId2ToJSON,
} from '../common/TypeId2.ts';

export interface CreateEventRequest {
  kind: CreateEventRequestKindEnum;
  title: string;
  startsAt: string;
  publish?: boolean;
  description?: string | null;
  coverImageUrl?: string | null;
  endsAt?: string | null;
  locationType?: CreateEventRequestLocationTypeEnum;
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

export enum CreateEventRequestKindEnum {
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
export enum CreateEventRequestLocationTypeEnum {
  Online = 'online',
  World = 'world',
  InPerson = 'in_person'
}

export function CreateEventRequestFromJSON(json: any): CreateEventRequest {
  return CreateEventRequestFromJSONTyped(json, false);
}

export function CreateEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'publish': !exists(json, 'publish') ? undefined : json['publish'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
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

export function CreateEventRequestToJSON(value?: CreateEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'startsAt': value.startsAt,
    'publish': value.publish,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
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

