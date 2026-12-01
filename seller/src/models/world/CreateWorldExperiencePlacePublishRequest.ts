export interface CreateWorldExperiencePlacePublishRequest {
	versionId?: string;
	notes?: string;
}
export function CreateWorldExperiencePlacePublishRequestFromJSON(json: any): CreateWorldExperiencePlacePublishRequest {
	return CreateWorldExperiencePlacePublishRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlacePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePublishRequest {
	if (json == null) return json;
	return {
		'versionId': json['versionId'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateWorldExperiencePlacePublishRequestToJSON(value?: CreateWorldExperiencePlacePublishRequest | null): any {
	if (value == null) return value;
	return {
		'versionId': value.versionId,
		'notes': value.notes,
	};
}
