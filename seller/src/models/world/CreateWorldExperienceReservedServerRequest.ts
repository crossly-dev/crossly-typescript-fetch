export interface CreateWorldExperienceReservedServerRequest {
	placeId: string;
	label?: string;
	ttlHours?: number;
}
export function CreateWorldExperienceReservedServerRequestFromJSON(json: any): CreateWorldExperienceReservedServerRequest {
	return CreateWorldExperienceReservedServerRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceReservedServerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReservedServerRequest {
	if (json == null) return json;
	return {
		'placeId': json['placeId'],
		'label': json['label'] ?? undefined,
		'ttlHours': json['ttlHours'] ?? undefined,
	};
}
export function CreateWorldExperienceReservedServerRequestToJSON(value?: CreateWorldExperienceReservedServerRequest | null): any {
	if (value == null) return value;
	return {
		'placeId': value.placeId,
		'label': value.label,
		'ttlHours': value.ttlHours,
	};
}
