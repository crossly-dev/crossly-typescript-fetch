export interface CreateBulkBatchItemRequest {
	/** Already uploaded (presign); primary first. */
	imageUrls: Array<string>;
	backImageUrl?: string;
	/** A guided /scan capture this item came from. */
	scanCaptureId?: string;
	identifyRoute?: CreateBulkBatchItemRequestIdentifyRouteEnum;
	title?: string;
	/** Omit to append at the end. */
	position?: number;
}
export enum CreateBulkBatchItemRequestIdentifyRouteEnum {
	Magic = 'magic',
	Market = 'market',
	Auto = 'auto'
}
export function CreateBulkBatchItemRequestFromJSON(json: any): CreateBulkBatchItemRequest {
	return CreateBulkBatchItemRequestFromJSONTyped(json, false);
}
export function CreateBulkBatchItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemRequest {
	if (json == null) return json;
	return {
		'imageUrls': json['imageUrls'],
		'backImageUrl': json['backImageUrl'] ?? undefined,
		'scanCaptureId': json['scanCaptureId'] ?? undefined,
		'identifyRoute': json['identifyRoute'] ?? undefined,
		'title': json['title'] ?? undefined,
		'position': json['position'] ?? undefined,
	};
}
export function CreateBulkBatchItemRequestToJSON(value?: CreateBulkBatchItemRequest | null): any {
	if (value == null) return value;
	return {
		'imageUrls': value.imageUrls,
		'backImageUrl': value.backImageUrl,
		'scanCaptureId': value.scanCaptureId,
		'identifyRoute': value.identifyRoute,
		'title': value.title,
		'position': value.position,
	};
}
