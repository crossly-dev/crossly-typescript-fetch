import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBulkBatchItemRequest {
  skuId?: string | null;
  variantId?: string | null;
  priceCents?: number | null;
  quantity?: number;
  costBasisCents?: number | null;
  condition?: string | null;
  /**
   * 'skipped' drops a row; 'resolved' re-includes one.
   */
  status?: UpdateBulkBatchItemRequestStatusEnum;
  /**
   * Reorder / move photos between items (primary first).
   */
  imageUrls?: Array<string>;
  backImageUrl?: string | null;
  title?: string | null;
  identifyRoute?: UpdateBulkBatchItemRequestIdentifyRouteEnum;
  /**
   * The Magic draft the seller made for this item from the swipe deck.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': !exists(json, 'skuId') ? undefined : json['skuId'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'imageUrls': !exists(json, 'imageUrls') ? undefined : json['imageUrls'],
    'backImageUrl': !exists(json, 'backImageUrl') ? undefined : json['backImageUrl'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'identifyRoute': !exists(json, 'identifyRoute') ? undefined : json['identifyRoute'],
    'magicDraftId': !exists(json, 'magicDraftId') ? undefined : json['magicDraftId'],
    'scanCaptureId': !exists(json, 'scanCaptureId') ? undefined : json['scanCaptureId'],
    'position': !exists(json, 'position') ? undefined : json['position'],
  };
}

export function UpdateBulkBatchItemRequestToJSON(value?: UpdateBulkBatchItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

