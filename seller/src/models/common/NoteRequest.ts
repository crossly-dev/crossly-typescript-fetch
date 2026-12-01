export interface NoteRequest {
	note?: string;
}
export function NoteRequestFromJSON(json: any): NoteRequest {
	return NoteRequestFromJSONTyped(json, false);
}
export function NoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): NoteRequest {
	if (json == null) return json;
	return {
		'note': json['note'] ?? undefined,
	};
}
export function NoteRequestToJSON(value?: NoteRequest | null): any {
	if (value == null) return value;
	return {
		'note': value.note,
	};
}
