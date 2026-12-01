export interface UpdateWorldExperienceEventRequest {
	name?: string;
	startsAt?: string;
	endsAt?: string;
	values?: { [key: string]: any; };
	topic?: string | null;
}
export function UpdateWorldExperienceEventRequestFromJSON(json: any): UpdateWorldExperienceEventRequest {
	return UpdateWorldExperienceEventRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceEventRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'values': json['values'] ?? undefined,
		'topic': json['topic'] ?? undefined,
	};
}
export function UpdateWorldExperienceEventRequestToJSON(value?: UpdateWorldExperienceEventRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'values': value.values,
		'topic': value.topic,
	};
}
