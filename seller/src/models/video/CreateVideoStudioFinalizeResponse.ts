export interface CreateVideoStudioFinalizeResponse {
	videoUrl: string;
	objectKey: string;
	bytes: number;
	contentType: string;
	width?: number | null;
	height?: number | null;
	listingId?: string | null;
}
export function CreateVideoStudioFinalizeResponseFromJSON(json: any): CreateVideoStudioFinalizeResponse {
	return CreateVideoStudioFinalizeResponseFromJSONTyped(json, false);
}
export function CreateVideoStudioFinalizeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoStudioFinalizeResponse {
	if (json == null) return json;
	return {
		'videoUrl': json['videoUrl'],
		'objectKey': json['objectKey'],
		'bytes': json['bytes'],
		'contentType': json['contentType'],
		'width': json['width'] ?? undefined,
		'height': json['height'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
	};
}
export function CreateVideoStudioFinalizeResponseToJSON(value?: CreateVideoStudioFinalizeResponse | null): any {
	if (value == null) return value;
	return {
		'videoUrl': value.videoUrl,
		'objectKey': value.objectKey,
		'bytes': value.bytes,
		'contentType': value.contentType,
		'width': value.width,
		'height': value.height,
		'listingId': value.listingId,
	};
}
