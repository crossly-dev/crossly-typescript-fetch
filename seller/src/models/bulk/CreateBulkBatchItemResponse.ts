import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemResponseCellRegion,
  CreateBulkBatchItemResponseCellRegionFromJSON,
  CreateBulkBatchItemResponseCellRegionFromJSONTyped,
  CreateBulkBatchItemResponseCellRegionToJSON,
} from './CreateBulkBatchItemResponseCellRegion.ts';
import {
  CreateBulkBatchItemResponseGrading,
  CreateBulkBatchItemResponseGradingFromJSON,
  CreateBulkBatchItemResponseGradingFromJSONTyped,
  CreateBulkBatchItemResponseGradingToJSON,
} from './CreateBulkBatchItemResponseGrading.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'quantity': json['quantity'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'position': json['position'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'batchId': json['batchId'],
    'identifyRoute': !exists(json, 'identifyRoute') ? undefined : json['identifyRoute'],
    'sourceImageUrl': json['sourceImageUrl'],
    'imageUrls': json['imageUrls'],
    'cellRegion': !exists(json, 'cellRegion') ? undefined : CreateBulkBatchItemResponseCellRegionFromJSON(json['cellRegion']),
    'cropUrl': !exists(json, 'cropUrl') ? undefined : json['cropUrl'],
    'backImageUrl': !exists(json, 'backImageUrl') ? undefined : json['backImageUrl'],
    'backCropUrl': !exists(json, 'backCropUrl') ? undefined : json['backCropUrl'],
    'anchorKind': !exists(json, 'anchorKind') ? undefined : json['anchorKind'],
    'anchorValue': !exists(json, 'anchorValue') ? undefined : json['anchorValue'],
    'skuId': !exists(json, 'skuId') ? undefined : json['skuId'],
    'confidence': !exists(json, 'confidence') ? undefined : json['confidence'],
    'priceSuggestedCents': !exists(json, 'priceSuggestedCents') ? undefined : json['priceSuggestedCents'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'priceBasis': !exists(json, 'priceBasis') ? undefined : json['priceBasis'],
    'priceSampleSize': !exists(json, 'priceSampleSize') ? undefined : json['priceSampleSize'],
    'matchSource': !exists(json, 'matchSource') ? undefined : json['matchSource'],
    'magicRunId': !exists(json, 'magicRunId') ? undefined : json['magicRunId'],
    'magicDraftId': !exists(json, 'magicDraftId') ? undefined : json['magicDraftId'],
    'scanCaptureId': !exists(json, 'scanCaptureId') ? undefined : json['scanCaptureId'],
  };
}

export function CreateBulkBatchItemResponseToJSON(value?: CreateBulkBatchItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

