export interface CreateWorldExperiencePlacePackageUpdateRequest {
	version?: number;
	force?: boolean;
}
export function CreateWorldExperiencePlacePackageUpdateRequestFromJSON(json: any): CreateWorldExperiencePlacePackageUpdateRequest {
	return CreateWorldExperiencePlacePackageUpdateRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlacePackageUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageUpdateRequest {
	if (json == null) return json;
	return {
		'version': json['version'] ?? undefined,
		'force': json['force'] ?? undefined,
	};
}
export function CreateWorldExperiencePlacePackageUpdateRequestToJSON(value?: CreateWorldExperiencePlacePackageUpdateRequest | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'force': value.force,
	};
}
