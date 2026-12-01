export interface CreateVideoRequestDeclineRequest {
	note?: string | null;
}
export function CreateVideoRequestDeclineRequestFromJSON(json: any): CreateVideoRequestDeclineRequest {
	return CreateVideoRequestDeclineRequestFromJSONTyped(json, false);
}
export function CreateVideoRequestDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestDeclineRequest {
	if (json == null) return json;
	return {
		'note': json['note'] ?? undefined,
	};
}
export function CreateVideoRequestDeclineRequestToJSON(value?: CreateVideoRequestDeclineRequest | null): any {
	if (value == null) return value;
	return {
		'note': value.note,
	};
}
