export interface CreateWorldPackageVersionResponseDataPropagation {
	placeId: string;
	experienceId: string;
	updated: number;
	/** Auto-updating copies left alone because they were edited in the place. */
	skippedModified: number;
	/** Copies with auto-update off: they show "update available". */
	pinned: number;
	error?: string | null;
}
export function CreateWorldPackageVersionResponseDataPropagationFromJSON(json: any): CreateWorldPackageVersionResponseDataPropagation {
	return CreateWorldPackageVersionResponseDataPropagationFromJSONTyped(json, false);
}
export function CreateWorldPackageVersionResponseDataPropagationFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionResponseDataPropagation {
	if (json == null) return json;
	return {
		'placeId': json['placeId'],
		'experienceId': json['experienceId'],
		'updated': json['updated'],
		'skippedModified': json['skippedModified'],
		'pinned': json['pinned'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateWorldPackageVersionResponseDataPropagationToJSON(value?: CreateWorldPackageVersionResponseDataPropagation | null): any {
	if (value == null) return value;
	return {
		'placeId': value.placeId,
		'experienceId': value.experienceId,
		'updated': value.updated,
		'skippedModified': value.skippedModified,
		'pinned': value.pinned,
		'error': value.error,
	};
}
