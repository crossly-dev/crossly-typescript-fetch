import { exists } from '../../runtime.ts';
import { TypeId2, TypeId2FromJSON, TypeId2ToJSON } from '../common/TypeId2.ts';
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
	/** A World type's own settings (its configZ in shared branding/event-types.ts); refused on a standard kind. */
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
	if (json == null) return json;
	return {
		'kind': json['kind'] ?? undefined,
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'locationType': json['locationType'] ?? undefined,
		'locationText': json['locationText'] ?? undefined,
		'locationUrl': json['locationUrl'] ?? undefined,
		'rsvpEnabled': json['rsvpEnabled'] ?? undefined,
		'capacity': json['capacity'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'dropRef': !exists(json, 'dropRef') ? undefined : TypeId2FromJSON(json['dropRef']),
		'discountCodeId': json['discountCodeId'] ?? undefined,
		'featureOnStorefront': json['featureOnStorefront'] ?? undefined,
		'notifyFollowers': json['notifyFollowers'] ?? undefined,
		'worldConfig': json['worldConfig'] ?? undefined,
	};
}
export function UpdateEventRequestToJSON(value?: UpdateEventRequest | null): any {
	if (value == null) return value;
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
