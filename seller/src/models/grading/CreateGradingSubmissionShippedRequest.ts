export interface CreateGradingSubmissionShippedRequest {
	tracking?: string | null;
}
export function CreateGradingSubmissionShippedRequestFromJSON(json: any): CreateGradingSubmissionShippedRequest {
	return CreateGradingSubmissionShippedRequestFromJSONTyped(json, false);
}
export function CreateGradingSubmissionShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingSubmissionShippedRequest {
	if (json == null) return json;
	return {
		'tracking': json['tracking'] ?? undefined,
	};
}
export function CreateGradingSubmissionShippedRequestToJSON(value?: CreateGradingSubmissionShippedRequest | null): any {
	if (value == null) return value;
	return {
		'tracking': value.tracking,
	};
}
