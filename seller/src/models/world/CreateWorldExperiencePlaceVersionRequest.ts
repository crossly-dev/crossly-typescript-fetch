export interface CreateWorldExperiencePlaceVersionRequest {
	bundle: any | null;
	notes?: string;
}
export function CreateWorldExperiencePlaceVersionRequestFromJSON(json: any): CreateWorldExperiencePlaceVersionRequest {
	return CreateWorldExperiencePlaceVersionRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceVersionRequest {
	if (json == null) return json;
	return {
		'bundle': json['bundle'],
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceVersionRequestToJSON(value?: CreateWorldExperiencePlaceVersionRequest | null): any {
	if (value == null) return value;
	return {
		'bundle': value.bundle,
		'notes': value.notes,
	};
}
