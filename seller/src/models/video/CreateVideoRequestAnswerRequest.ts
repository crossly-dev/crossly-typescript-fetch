export interface CreateVideoRequestAnswerRequest {
	videoUrl: string;
	note?: string | null;
}
export function CreateVideoRequestAnswerRequestFromJSON(json: any): CreateVideoRequestAnswerRequest {
	return CreateVideoRequestAnswerRequestFromJSONTyped(json, false);
}
export function CreateVideoRequestAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerRequest {
	if (json == null) return json;
	return {
		'videoUrl': json['videoUrl'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateVideoRequestAnswerRequestToJSON(value?: CreateVideoRequestAnswerRequest | null): any {
	if (value == null) return value;
	return {
		'videoUrl': value.videoUrl,
		'note': value.note,
	};
}
