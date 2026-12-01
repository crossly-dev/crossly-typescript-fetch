import { exists } from '../../runtime.ts';
import { GetBuyerEventResponseDataDropRef, GetBuyerEventResponseDataDropRefFromJSON, GetBuyerEventResponseDataDropRefToJSON } from './GetBuyerEventResponseDataDropRef.ts';
import { GetBuyerEventResponseDataHost, GetBuyerEventResponseDataHostFromJSON, GetBuyerEventResponseDataHostToJSON } from './GetBuyerEventResponseDataHost.ts';
import { GetBuyerEventResponseDataListings, GetBuyerEventResponseDataListingsFromJSON, GetBuyerEventResponseDataListingsToJSON } from './GetBuyerEventResponseDataListings.ts';
import { GetBuyerEventResponseDataLiveShow, GetBuyerEventResponseDataLiveShowFromJSON, GetBuyerEventResponseDataLiveShowToJSON } from './GetBuyerEventResponseDataLiveShow.ts';
import { GetBuyerEventResponseDataPromo, GetBuyerEventResponseDataPromoFromJSON, GetBuyerEventResponseDataPromoToJSON } from './GetBuyerEventResponseDataPromo.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'kind': json['kind'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'] ?? undefined,
		'phase': json['phase'],
		'status': json['status'],
		'locationType': json['locationType'],
		'locationText': json['locationText'] ?? undefined,
		'locationUrl': json['locationUrl'] ?? undefined,
		'rsvpEnabled': json['rsvpEnabled'],
		'capacity': json['capacity'] ?? undefined,
		'goingCount': json['goingCount'],
		'interestedCount': json['interestedCount'],
		'spotsLeft': json['spotsLeft'] ?? undefined,
		'myRsvp': json['myRsvp'] ?? undefined,
		'host': !exists(json, 'host') ? undefined : GetBuyerEventResponseDataHostFromJSON(json['host']),
		'listings': ((json['listings'] as Array<any>).map(GetBuyerEventResponseDataListingsFromJSON)),
		'liveShow': !exists(json, 'liveShow') ? undefined : GetBuyerEventResponseDataLiveShowFromJSON(json['liveShow']),
		'dropRef': !exists(json, 'dropRef') ? undefined : GetBuyerEventResponseDataDropRefFromJSON(json['dropRef']),
		'promo': !exists(json, 'promo') ? undefined : GetBuyerEventResponseDataPromoFromJSON(json['promo']),
	};
}
export function GetBuyerEventResponseDataToJSON(value?: GetBuyerEventResponseData | null): any {
	if (value == null) return value;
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
