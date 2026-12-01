export interface CreateMileageFromSourcingRequest {
	/** Receipt refs (`log:<loggedAt>`) to suggest trips for; omitted = the newest SUGGESTION_WINDOW receipts. */
	sourcingLogRefs?: Array<string>;
}
export function CreateMileageFromSourcingRequestFromJSON(json: any): CreateMileageFromSourcingRequest {
	return CreateMileageFromSourcingRequestFromJSONTyped(json, false);
}
export function CreateMileageFromSourcingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingRequest {
	if (json == null) return json;
	return {
		'sourcingLogRefs': json['sourcingLogRefs'] ?? undefined,
	};
}
export function CreateMileageFromSourcingRequestToJSON(value?: CreateMileageFromSourcingRequest | null): any {
	if (value == null) return value;
	return {
		'sourcingLogRefs': value.sourcingLogRefs,
	};
}
