export interface CreateWorldExperienceExperienceEventRequest {
	title: string;
	description?: string;
	startsAt?: string;
	endsAt?: string;
	thumbnailUrl?: string | null;
	placeId?: string | null;
	liveEventId?: string | null;
}
export function CreateWorldExperienceExperienceEventRequestFromJSON(json: any): CreateWorldExperienceExperienceEventRequest {
	return CreateWorldExperienceExperienceEventRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperienceEventRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'liveEventId': json['liveEventId'] ?? undefined,
	};
}
export function CreateWorldExperienceExperienceEventRequestToJSON(value?: CreateWorldExperienceExperienceEventRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'thumbnailUrl': value.thumbnailUrl,
		'placeId': value.placeId,
		'liveEventId': value.liveEventId,
	};
}
