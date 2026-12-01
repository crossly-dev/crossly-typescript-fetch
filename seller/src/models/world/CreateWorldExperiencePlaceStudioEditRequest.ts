export interface CreateWorldExperiencePlaceStudioEditRequest {
	edits: Array<any>;
	batch?: string;
	note?: string;
}
export function CreateWorldExperiencePlaceStudioEditRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioEditRequest {
	return CreateWorldExperiencePlaceStudioEditRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioEditRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioEditRequest {
	if (json == null) return json;
	return {
		'edits': json['edits'],
		'batch': json['batch'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceStudioEditRequestToJSON(value?: CreateWorldExperiencePlaceStudioEditRequest | null): any {
	if (value == null) return value;
	return {
		'edits': value.edits,
		'batch': value.batch,
		'note': value.note,
	};
}
