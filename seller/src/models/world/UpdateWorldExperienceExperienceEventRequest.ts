export interface UpdateWorldExperienceExperienceEventRequest {
	title?: string;
	description?: string;
	startsAt?: string;
	endsAt?: string;
	thumbnailUrl?: string | null;
	placeId?: string | null;
	liveEventId?: string | null;
}
export function UpdateWorldExperienceExperienceEventRequestFromJSON(json: any): UpdateWorldExperienceExperienceEventRequest {
	return UpdateWorldExperienceExperienceEventRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceExperienceEventRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'liveEventId': json['liveEventId'] ?? undefined,
	};
}
export function UpdateWorldExperienceExperienceEventRequestToJSON(value?: UpdateWorldExperienceExperienceEventRequest | null): any {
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
