export interface ListWorldMeExperienceEventsItem {
	id: string;
	experienceId: string;
	placeId?: string | null;
	liveEventId?: string | null;
	title: string;
	description: string;
	thumbnailUrl?: string | null;
	startsAt: string;
	endsAt: string;
	status: ListWorldMeExperienceEventsItemStatusEnum;
	rsvpCount: number;
	/** Signed-in reader only: whether they RSVPed. */
	going?: boolean | null;
	experienceName: string;
}
export enum ListWorldMeExperienceEventsItemStatusEnum {
	Live = 'live',
	Cancelled = 'cancelled',
	Scheduled = 'scheduled',
	Ended = 'ended'
}
export function ListWorldMeExperienceEventsItemFromJSON(json: any): ListWorldMeExperienceEventsItem {
	return ListWorldMeExperienceEventsItemFromJSONTyped(json, false);
}
export function ListWorldMeExperienceEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeExperienceEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'],
		'placeId': json['placeId'] ?? undefined,
		'liveEventId': json['liveEventId'] ?? undefined,
		'title': json['title'],
		'description': json['description'],
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'status': json['status'],
		'rsvpCount': json['rsvpCount'],
		'going': json['going'] ?? undefined,
		'experienceName': json['experienceName'],
	};
}
export function ListWorldMeExperienceEventsItemToJSON(value?: ListWorldMeExperienceEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'placeId': value.placeId,
		'liveEventId': value.liveEventId,
		'title': value.title,
		'description': value.description,
		'thumbnailUrl': value.thumbnailUrl,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'status': value.status,
		'rsvpCount': value.rsvpCount,
		'going': value.going,
		'experienceName': value.experienceName,
	};
}
