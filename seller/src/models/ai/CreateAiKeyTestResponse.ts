export interface CreateAiKeyTestResponse {
	ok: boolean;
	message: string;
}
export function CreateAiKeyTestResponseFromJSON(json: any): CreateAiKeyTestResponse {
	return CreateAiKeyTestResponseFromJSONTyped(json, false);
}
export function CreateAiKeyTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyTestResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'message': json['message'],
	};
}
export function CreateAiKeyTestResponseToJSON(value?: CreateAiKeyTestResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'message': value.message,
	};
}
