import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemResponse,
  CreateBulkBatchItemResponseFromJSON,
  CreateBulkBatchItemResponseFromJSONTyped,
  CreateBulkBatchItemResponseToJSON,
} from './CreateBulkBatchItemResponse.ts';
import {
  GetBulkBatchResponseSkus,
  GetBulkBatchResponseSkusFromJSON,
  GetBulkBatchResponseSkusFromJSONTyped,
  GetBulkBatchResponseSkusToJSON,
} from './GetBulkBatchResponseSkus.ts';
import {
  ListBulkBatchesItem,
  ListBulkBatchesItemFromJSON,
  ListBulkBatchesItemFromJSONTyped,
  ListBulkBatchesItemToJSON,
} from './ListBulkBatchesItem.ts';

export interface GetBulkBatchResponse {
  batch: ListBulkBatchesItem;
  items: Array<CreateBulkBatchItemResponse>;
  skus: Array<GetBulkBatchResponseSkus>;
}

export function GetBulkBatchResponseFromJSON(json: any): GetBulkBatchResponse {
  return GetBulkBatchResponseFromJSONTyped(json, false);
}

export function GetBulkBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBulkBatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'batch': ListBulkBatchesItemFromJSON(json['batch']),
    'items': ((json['items'] as Array<any>).map(CreateBulkBatchItemResponseFromJSON)),
    'skus': ((json['skus'] as Array<any>).map(GetBulkBatchResponseSkusFromJSON)),
  };
}

export function GetBulkBatchResponseToJSON(value?: GetBulkBatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'batch': ListBulkBatchesItemToJSON(value.batch),
    'items': ((value.items as Array<any>).map(CreateBulkBatchItemResponseToJSON)),
    'skus': ((value.skus as Array<any>).map(GetBulkBatchResponseSkusToJSON)),
  };
}

