import { exists } from '../../runtime.ts';
import { CreateBulkBatchItemResponseCellRegion, CreateBulkBatchItemResponseCellRegionFromJSON, CreateBulkBatchItemResponseCellRegionToJSON } from './CreateBulkBatchItemResponseCellRegion.ts';
import { CreateBulkBatchItemResponseGrading, CreateBulkBatchItemResponseGradingFromJSON, CreateBulkBatchItemResponseGradingToJSON } from './CreateBulkBatchItemResponseGrading.ts';
export interface CreateBulkBatchItemResponse {
	id: string;
	createdAt: Date;
	status: string;
	variantId?: string | null;
	quantity: number;
	condition?: string | null;
	grading?: CreateBulkBatchItemResponseGrading | null;
	costBasisCents?: number | null;
	title?: string | null;
	listingId?: string | null;
	position: number;
	error?: string | null;
	batchId: string;
	identifyRoute?: string | null;
	sourceImageUrl: string;
	imageUrls: Array<string>;
	cellRegion?: CreateBulkBatchItemResponseCellRegion | null;
	cropUrl?: string | null;
	backImageUrl?: string | null;
	backCropUrl?: string | null;
	anchorKind?: string | null;
	anchorValue?: string | null;
	skuId?: string | null;
	confidence?: number | null;
	priceSuggestedCents?: number | null;
	priceCents?: number | null;
	priceBasis?: string | null;
	priceSampleSize?: number | null;
	matchSource?: string | null;
	magicRunId?: string | null;
	magicDraftId?: string | null;
	scanCaptureId?: string | null;
}
export function CreateBulkBatchItemResponseFromJSON(json: any): CreateBulkBatchItemResponse {
	return CreateBulkBatchItemResponseFromJSONTyped(json, false);
}
export function CreateBulkBatchItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'variantId': json['variantId'] ?? undefined,
		'quantity': json['quantity'],
		'condition': json['condition'] ?? undefined,
		'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'title': json['title'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'position': json['position'],
		'error': json['error'] ?? undefined,
		'batchId': json['batchId'],
		'identifyRoute': json['identifyRoute'] ?? undefined,
		'sourceImageUrl': json['sourceImageUrl'],
		'imageUrls': json['imageUrls'],
		'cellRegion': !exists(json, 'cellRegion') ? undefined : CreateBulkBatchItemResponseCellRegionFromJSON(json['cellRegion']),
		'cropUrl': json['cropUrl'] ?? undefined,
		'backImageUrl': json['backImageUrl'] ?? undefined,
		'backCropUrl': json['backCropUrl'] ?? undefined,
		'anchorKind': json['anchorKind'] ?? undefined,
		'anchorValue': json['anchorValue'] ?? undefined,
		'skuId': json['skuId'] ?? undefined,
		'confidence': json['confidence'] ?? undefined,
		'priceSuggestedCents': json['priceSuggestedCents'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'priceBasis': json['priceBasis'] ?? undefined,
		'priceSampleSize': json['priceSampleSize'] ?? undefined,
		'matchSource': json['matchSource'] ?? undefined,
		'magicRunId': json['magicRunId'] ?? undefined,
		'magicDraftId': json['magicDraftId'] ?? undefined,
		'scanCaptureId': json['scanCaptureId'] ?? undefined,
	};
}
export function CreateBulkBatchItemResponseToJSON(value?: CreateBulkBatchItemResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'status': value.status,
		'variantId': value.variantId,
		'quantity': value.quantity,
		'condition': value.condition,
		'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
		'costBasisCents': value.costBasisCents,
		'title': value.title,
		'listingId': value.listingId,
		'position': value.position,
		'error': value.error,
		'batchId': value.batchId,
		'identifyRoute': value.identifyRoute,
		'sourceImageUrl': value.sourceImageUrl,
		'imageUrls': value.imageUrls,
		'cellRegion': CreateBulkBatchItemResponseCellRegionToJSON(value.cellRegion),
		'cropUrl': value.cropUrl,
		'backImageUrl': value.backImageUrl,
		'backCropUrl': value.backCropUrl,
		'anchorKind': value.anchorKind,
		'anchorValue': value.anchorValue,
		'skuId': value.skuId,
		'confidence': value.confidence,
		'priceSuggestedCents': value.priceSuggestedCents,
		'priceCents': value.priceCents,
		'priceBasis': value.priceBasis,
		'priceSampleSize': value.priceSampleSize,
		'matchSource': value.matchSource,
		'magicRunId': value.magicRunId,
		'magicDraftId': value.magicDraftId,
		'scanCaptureId': value.scanCaptureId,
	};
}
