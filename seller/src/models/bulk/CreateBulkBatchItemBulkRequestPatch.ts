import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchItemBulkRequestPatch {
  priceCents?: number | null;
  quantity?: number;
  costBasisCents?: number | null;
  condition?: string | null;
  status?: CreateBulkBatchItemBulkRequestPatchStatusEnum;
  identifyRoute?: CreateBulkBatchItemBulkRequestPatchIdentifyRouteEnum;
}

export enum CreateBulkBatchItemBulkRequestPatchStatusEnum {
  Skipped = 'skipped',
  Resolved = 'resolved'
}/**
*/
export enum CreateBulkBatchItemBulkRequestPatchIdentifyRouteEnum {
  Magic = 'magic',
  Market = 'market',
  Auto = 'auto'
}

export function CreateBulkBatchItemBulkRequestPatchFromJSON(json: any): CreateBulkBatchItemBulkRequestPatch {
  return CreateBulkBatchItemBulkRequestPatchFromJSONTyped(json, false);
}

export function CreateBulkBatchItemBulkRequestPatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemBulkRequestPatch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'identifyRoute': !exists(json, 'identifyRoute') ? undefined : json['identifyRoute'],
  };
}

export function CreateBulkBatchItemBulkRequestPatchToJSON(value?: CreateBulkBatchItemBulkRequestPatch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'quantity': value.quantity,
    'costBasisCents': value.costBasisCents,
    'condition': value.condition,
    'status': value.status,
    'identifyRoute': value.identifyRoute,
  };
}

