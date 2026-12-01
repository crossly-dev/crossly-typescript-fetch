import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemBulkRequestPatch,
  CreateBulkBatchItemBulkRequestPatchFromJSON,
  CreateBulkBatchItemBulkRequestPatchFromJSONTyped,
  CreateBulkBatchItemBulkRequestPatchToJSON,
} from './CreateBulkBatchItemBulkRequestPatch.ts';

export interface CreateBulkBatchItemBulkRequest {
  itemIds: Array<string>;
  patch: CreateBulkBatchItemBulkRequestPatch;
}

export function CreateBulkBatchItemBulkRequestFromJSON(json: any): CreateBulkBatchItemBulkRequest {
  return CreateBulkBatchItemBulkRequestFromJSONTyped(json, false);
}

export function CreateBulkBatchItemBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemIds': json['itemIds'],
    'patch': CreateBulkBatchItemBulkRequestPatchFromJSON(json['patch']),
  };
}

export function CreateBulkBatchItemBulkRequestToJSON(value?: CreateBulkBatchItemBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemIds': value.itemIds,
    'patch': CreateBulkBatchItemBulkRequestPatchToJSON(value.patch),
  };
}

