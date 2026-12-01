export interface CreateProductFeedRotateRequest {
	/** Keep the old URL answering this many hours (0 = dead at once). Absent = the feed's own setting. */
	graceHours?: number;
}
export function CreateProductFeedRotateRequestFromJSON(json: any): CreateProductFeedRotateRequest {
	return CreateProductFeedRotateRequestFromJSONTyped(json, false);
}
export function CreateProductFeedRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRotateRequest {
	if (json == null) return json;
	return {
		'graceHours': json['graceHours'] ?? undefined,
	};
}
export function CreateProductFeedRotateRequestToJSON(value?: CreateProductFeedRotateRequest | null): any {
	if (value == null) return value;
	return {
		'graceHours': value.graceHours,
	};
}
