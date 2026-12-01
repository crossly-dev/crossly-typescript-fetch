export interface CreateEmailProviderTestResponseData {
	ok: boolean;
	/** One sanitized line. */
	message: string;
	/** Kept for older clients: the same sanitized line when it failed. */
	error?: string | null;
}
export function CreateEmailProviderTestResponseDataFromJSON(json: any): CreateEmailProviderTestResponseData {
	return CreateEmailProviderTestResponseDataFromJSONTyped(json, false);
}
export function CreateEmailProviderTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'message': json['message'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateEmailProviderTestResponseDataToJSON(value?: CreateEmailProviderTestResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'message': value.message,
		'error': value.error,
	};
}
