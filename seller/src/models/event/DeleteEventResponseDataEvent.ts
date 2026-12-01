import { exists } from '../../runtime.ts';
import { TypeId2, TypeId2FromJSON, TypeId2ToJSON } from '../common/TypeId2.ts';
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
		'locationType': json['locationType'],
		'locationText': json['locationText'] ?? undefined,
		'locationUrl': json['locationUrl'] ?? undefined,
		'status': json['status'],
		'phase': json['phase'],
		'rsvpEnabled': json['rsvpEnabled'],
		'capacity': json['capacity'] ?? undefined,
		'listingIds': json['listingIds'],
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'dropRef': !exists(json, 'dropRef') ? undefined : TypeId2FromJSON(json['dropRef']),
		'discountCodeId': json['discountCodeId'] ?? undefined,
		'featureOnStorefront': json['featureOnStorefront'],
		'notifyFollowers': json['notifyFollowers'],
		'notifiedAt': json['notifiedAt'] ?? undefined,
		'viewCount': json['viewCount'],
		'goingCount': json['goingCount'],
		'interestedCount': json['interestedCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function DeleteEventResponseDataEventToJSON(value?: DeleteEventResponseDataEvent | null): any {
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
