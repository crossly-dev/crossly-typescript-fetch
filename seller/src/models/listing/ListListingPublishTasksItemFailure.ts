export interface ListListingPublishTasksItemFailure {
	/** The marketplace's error in plain words (shared activity-log explainFailure). */
	headline: string;
	advice?: string | null;
	/** The stored, already-sanitized error text. */
	message: string;
}
export function ListListingPublishTasksItemFailureFromJSON(json: any): ListListingPublishTasksItemFailure {
	return ListListingPublishTasksItemFailureFromJSONTyped(json, false);
}
export function ListListingPublishTasksItemFailureFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingPublishTasksItemFailure {
	if (json == null) return json;
	return {
		'headline': json['headline'],
		'advice': json['advice'] ?? undefined,
		'message': json['message'],
	};
}
export function ListListingPublishTasksItemFailureToJSON(value?: ListListingPublishTasksItemFailure | null): any {
	if (value == null) return value;
	return {
		'headline': value.headline,
		'advice': value.advice,
		'message': value.message,
	};
}
