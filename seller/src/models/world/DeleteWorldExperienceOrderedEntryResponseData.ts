export interface DeleteWorldExperienceOrderedEntryResponseData {
	removed: boolean;
	previous?: number | null;
}
export function DeleteWorldExperienceOrderedEntryResponseDataFromJSON(json: any): DeleteWorldExperienceOrderedEntryResponseData {
	return DeleteWorldExperienceOrderedEntryResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldExperienceOrderedEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceOrderedEntryResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
		'previous': json['previous'] ?? undefined,
	};
}
export function DeleteWorldExperienceOrderedEntryResponseDataToJSON(value?: DeleteWorldExperienceOrderedEntryResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
		'previous': value.previous,
	};
}
