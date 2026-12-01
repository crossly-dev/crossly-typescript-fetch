export interface CreateWorldExperienceExperienceEventRsvpRequest {
	going: boolean;
	remind?: boolean;
	timeZone?: string | null;
}
export function CreateWorldExperienceExperienceEventRsvpRequestFromJSON(json: any): CreateWorldExperienceExperienceEventRsvpRequest {
	return CreateWorldExperienceExperienceEventRsvpRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperienceEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperienceEventRsvpRequest {
	if (json == null) return json;
	return {
		'going': json['going'],
		'remind': json['remind'] ?? undefined,
		'timeZone': json['timeZone'] ?? undefined,
	};
}
export function CreateWorldExperienceExperienceEventRsvpRequestToJSON(value?: CreateWorldExperienceExperienceEventRsvpRequest | null): any {
	if (value == null) return value;
	return {
		'going': value.going,
		'remind': value.remind,
		'timeZone': value.timeZone,
	};
}
