export interface DeleteWorldExperienceDatastoreEntryResponseData {
	removed: boolean;
	version?: number | null;
}
export function DeleteWorldExperienceDatastoreEntryResponseDataFromJSON(json: any): DeleteWorldExperienceDatastoreEntryResponseData {
	return DeleteWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceDatastoreEntryResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
		'version': json['version'] ?? undefined,
	};
}
export function DeleteWorldExperienceDatastoreEntryResponseDataToJSON(value?: DeleteWorldExperienceDatastoreEntryResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
		'version': value.version,
	};
}
