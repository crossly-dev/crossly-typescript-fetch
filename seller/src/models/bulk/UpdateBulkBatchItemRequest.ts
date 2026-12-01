export interface UpdateBulkBatchItemRequest {
	skuId?: string | null;
	variantId?: string | null;
	priceCents?: number | null;
	quantity?: number;
	costBasisCents?: number | null;
	condition?: string | null;
	/** 'skipped' drops a row; 'resolved' re-includes one. */
	status?: UpdateBulkBatchItemRequestStatusEnum;
	/** Reorder / move photos between items (primary first). */
	imageUrls?: Array<string>;
	backImageUrl?: string | null;
	title?: string | null;
	identifyRoute?: UpdateBulkBatchItemRequestIdentifyRouteEnum;
	/** The Magic draft the seller made for this item from the swipe deck. */
	magicDraftId?: string | null;
	scanCaptureId?: string | null;
	position?: number;
}
export enum UpdateBulkBatchItemRequestStatusEnum {
	Skipped = 'skipped',
	Resolved = 'resolved'
}/**
*/
export enum UpdateBulkBatchItemRequestIdentifyRouteEnum {
	Magic = 'magic',
	Market = 'market',
	Auto = 'auto'
}
export function UpdateBulkBatchItemRequestFromJSON(json: any): UpdateBulkBatchItemRequest {
	return UpdateBulkBatchItemRequestFromJSONTyped(json, false);
}
export function UpdateBulkBatchItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchItemRequest {
	if (json == null) return json;
	return {
		'skuId': json['skuId'] ?? undefined,
		'variantId': json['variantId'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'status': json['status'] ?? undefined,
		'imageUrls': json['imageUrls'] ?? undefined,
		'backImageUrl': json['backImageUrl'] ?? undefined,
		'title': json['title'] ?? undefined,
		'identifyRoute': json['identifyRoute'] ?? undefined,
		'magicDraftId': json['magicDraftId'] ?? undefined,
		'scanCaptureId': json['scanCaptureId'] ?? undefined,
		'position': json['position'] ?? undefined,
	};
}
export function UpdateBulkBatchItemRequestToJSON(value?: UpdateBulkBatchItemRequest | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'variantId': value.variantId,
		'priceCents': value.priceCents,
		'quantity': value.quantity,
		'costBasisCents': value.costBasisCents,
		'condition': value.condition,
		'status': value.status,
		'imageUrls': value.imageUrls,
		'backImageUrl': value.backImageUrl,
		'title': value.title,
		'identifyRoute': value.identifyRoute,
		'magicDraftId': value.magicDraftId,
		'scanCaptureId': value.scanCaptureId,
		'position': value.position,
	};
}
