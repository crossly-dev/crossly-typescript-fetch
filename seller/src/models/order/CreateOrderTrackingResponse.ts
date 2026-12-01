export interface CreateOrderTrackingResponse {
	jobId?: string | null;
}
export function CreateOrderTrackingResponseFromJSON(json: any): CreateOrderTrackingResponse {
	return CreateOrderTrackingResponseFromJSONTyped(json, false);
}
export function CreateOrderTrackingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTrackingResponse {
	if (json == null) return json;
	return {
		'jobId': json['jobId'] ?? undefined,
	};
}
export function CreateOrderTrackingResponseToJSON(value?: CreateOrderTrackingResponse | null): any {
	if (value == null) return value;
	return {
		'jobId': value.jobId,
	};
}
