export interface UpdateWorldExperiencePlaceVersionNoteRequest {
	notes: string;
}
export function UpdateWorldExperiencePlaceVersionNoteRequestFromJSON(json: any): UpdateWorldExperiencePlaceVersionNoteRequest {
	return UpdateWorldExperiencePlaceVersionNoteRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceVersionNoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceVersionNoteRequest {
	if (json == null) return json;
	return {
		'notes': json['notes'],
	};
}
export function UpdateWorldExperiencePlaceVersionNoteRequestToJSON(value?: UpdateWorldExperiencePlaceVersionNoteRequest | null): any {
	if (value == null) return value;
	return {
		'notes': value.notes,
	};
}
