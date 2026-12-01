export interface CreateAiTestKeyResponse {
	valid: boolean;
	message: string;
}
export function CreateAiTestKeyResponseFromJSON(json: any): CreateAiTestKeyResponse {
	return CreateAiTestKeyResponseFromJSONTyped(json, false);
}
export function CreateAiTestKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiTestKeyResponse {
	if (json == null) return json;
	return {
		'valid': json['valid'],
		'message': json['message'],
	};
}
export function CreateAiTestKeyResponseToJSON(value?: CreateAiTestKeyResponse | null): any {
	if (value == null) return value;
	return {
		'valid': value.valid,
		'message': value.message,
	};
}
