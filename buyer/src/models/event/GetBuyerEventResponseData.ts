import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerEventResponseDataDropRef,
  GetBuyerEventResponseDataDropRefFromJSON,
  GetBuyerEventResponseDataDropRefFromJSONTyped,
  GetBuyerEventResponseDataDropRefToJSON,
} from './GetBuyerEventResponseDataDropRef.ts';
import {
  GetBuyerEventResponseDataHost,
  GetBuyerEventResponseDataHostFromJSON,
  GetBuyerEventResponseDataHostFromJSONTyped,
  GetBuyerEventResponseDataHostToJSON,
} from './GetBuyerEventResponseDataHost.ts';
import {
  GetBuyerEventResponseDataListings,
  GetBuyerEventResponseDataListingsFromJSON,
  GetBuyerEventResponseDataListingsFromJSONTyped,
  GetBuyerEventResponseDataListingsToJSON,
} from './GetBuyerEventResponseDataListings.ts';
import {
  GetBuyerEventResponseDataLiveShow,
  GetBuyerEventResponseDataLiveShowFromJSON,
  GetBuyerEventResponseDataLiveShowFromJSONTyped,
  GetBuyerEventResponseDataLiveShowToJSON,
} from './GetBuyerEventResponseDataLiveShow.ts';
import {
  GetBuyerEventResponseDataPromo,
  GetBuyerEventResponseDataPromoFromJSON,
  GetBuyerEventResponseDataPromoFromJSONTyped,
  GetBuyerEventResponseDataPromoToJSON,
} from './GetBuyerEventResponseDataPromo.ts';

export interface GetBuyerEventResponseData {
  id: string;
  slug: string;
  kind: string;
  title: string;
  description?: string | null;
  coverImageUrl?: string | null;
  startsAt: string;
  endsAt?: string | null;
  phase: GetBuyerEventResponseDataPhaseEnum;
  status: string;
  locationType: string;
  locationText?: string | null;
  locationUrl?: string | null;
  rsvpEnabled: boolean;
  capacity?: number | null;
  goingCount: number;
  interestedCount: number;
  spotsLeft?: number | null;
  myRsvp?: string | null;
  host?: GetBuyerEventResponseDataHost | null;
  listings: Array<GetBuyerEventResponseDataListings>;
  liveShow?: GetBuyerEventResponseDataLiveShow | null;
  dropRef?: GetBuyerEventResponseDataDropRef | null;
  promo?: GetBuyerEventResponseDataPromo | null;
}

export enum GetBuyerEventResponseDataPhaseEnum {
  Live = 'live',
  Upcoming = 'upcoming',
  Ended = 'ended'
}

export function GetBuyerEventResponseDataFromJSON(json: any): GetBuyerEventResponseData {
  return GetBuyerEventResponseDataFromJSONTyped(json, false);
}

export function GetBuyerEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseData {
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
    'phase': json['phase'],
    'status': json['status'],
    'locationType': json['locationType'],
    'locationText': !exists(json, 'locationText') ? undefined : json['locationText'],
    'locationUrl': !exists(json, 'locationUrl') ? undefined : json['locationUrl'],
    'rsvpEnabled': json['rsvpEnabled'],
    'capacity': !exists(json, 'capacity') ? undefined : json['capacity'],
    'goingCount': json['goingCount'],
    'interestedCount': json['interestedCount'],
    'spotsLeft': !exists(json, 'spotsLeft') ? undefined : json['spotsLeft'],
    'myRsvp': !exists(json, 'myRsvp') ? undefined : json['myRsvp'],
    'host': !exists(json, 'host') ? undefined : GetBuyerEventResponseDataHostFromJSON(json['host']),
    'listings': ((json['listings'] as Array<any>).map(GetBuyerEventResponseDataListingsFromJSON)),
    'liveShow': !exists(json, 'liveShow') ? undefined : GetBuyerEventResponseDataLiveShowFromJSON(json['liveShow']),
    'dropRef': !exists(json, 'dropRef') ? undefined : GetBuyerEventResponseDataDropRefFromJSON(json['dropRef']),
    'promo': !exists(json, 'promo') ? undefined : GetBuyerEventResponseDataPromoFromJSON(json['promo']),
  };
}

export function GetBuyerEventResponseDataToJSON(value?: GetBuyerEventResponseData | null): any {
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
    'phase': value.phase,
    'status': value.status,
    'locationType': value.locationType,
    'locationText': value.locationText,
    'locationUrl': value.locationUrl,
    'rsvpEnabled': value.rsvpEnabled,
    'capacity': value.capacity,
    'goingCount': value.goingCount,
    'interestedCount': value.interestedCount,
    'spotsLeft': value.spotsLeft,
    'myRsvp': value.myRsvp,
    'host': GetBuyerEventResponseDataHostToJSON(value.host),
    'listings': ((value.listings as Array<any>).map(GetBuyerEventResponseDataListingsToJSON)),
    'liveShow': GetBuyerEventResponseDataLiveShowToJSON(value.liveShow),
    'dropRef': GetBuyerEventResponseDataDropRefToJSON(value.dropRef),
    'promo': GetBuyerEventResponseDataPromoToJSON(value.promo),
  };
}

