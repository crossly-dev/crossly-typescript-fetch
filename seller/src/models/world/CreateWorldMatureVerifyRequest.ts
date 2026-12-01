export interface CreateWorldMatureVerifyRequest {
	returnPath?: string;
}
export function CreateWorldMatureVerifyRequestFromJSON(json: any): CreateWorldMatureVerifyRequest {
	return CreateWorldMatureVerifyRequestFromJSONTyped(json, false);
}
export function CreateWorldMatureVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyRequest {
	if (json == null) return json;
	return {
		'returnPath': json['returnPath'] ?? undefined,
	};
}
export function CreateWorldMatureVerifyRequestToJSON(value?: CreateWorldMatureVerifyRequest | null): any {
	if (value == null) return value;
	return {
		'returnPath': value.returnPath,
	};
}
