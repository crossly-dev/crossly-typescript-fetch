export interface CreateVideoStudioFinalizeRequest {
	objectKey: string;
	listingId?: string;
	width?: number;
	height?: number;
	jobId?: string;
	credits?: number;
}
export function CreateVideoStudioFinalizeRequestFromJSON(json: any): CreateVideoStudioFinalizeRequest {
	return CreateVideoStudioFinalizeRequestFromJSONTyped(json, false);
}
export function CreateVideoStudioFinalizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoStudioFinalizeRequest {
	if (json == null) return json;
	return {
		'objectKey': json['objectKey'],
		'listingId': json['listingId'] ?? undefined,
		'width': json['width'] ?? undefined,
		'height': json['height'] ?? undefined,
		'jobId': json['jobId'] ?? undefined,
		'credits': json['credits'] ?? undefined,
	};
}
export function CreateVideoStudioFinalizeRequestToJSON(value?: CreateVideoStudioFinalizeRequest | null): any {
	if (value == null) return value;
	return {
		'objectKey': value.objectKey,
		'listingId': value.listingId,
		'width': value.width,
		'height': value.height,
		'jobId': value.jobId,
		'credits': value.credits,
	};
}
