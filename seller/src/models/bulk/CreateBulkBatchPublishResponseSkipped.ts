import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchPublishResponseSkipped {
  itemId: string;
  reason: string;
}

export function CreateBulkBatchPublishResponseSkippedFromJSON(json: any): CreateBulkBatchPublishResponseSkipped {
  return CreateBulkBatchPublishResponseSkippedFromJSONTyped(json, false);
}

export function CreateBulkBatchPublishResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishResponseSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'reason': json['reason'],
  };
}

export function CreateBulkBatchPublishResponseSkippedToJSON(value?: CreateBulkBatchPublishResponseSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'reason': value.reason,
  };
}

