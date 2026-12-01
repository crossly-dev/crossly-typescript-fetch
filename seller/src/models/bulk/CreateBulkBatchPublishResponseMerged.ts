import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchPublishResponseMerged {
  itemId: string;
  listingId: string;
  addedQuantity: number;
}

export function CreateBulkBatchPublishResponseMergedFromJSON(json: any): CreateBulkBatchPublishResponseMerged {
  return CreateBulkBatchPublishResponseMergedFromJSONTyped(json, false);
}

export function CreateBulkBatchPublishResponseMergedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishResponseMerged {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'listingId': json['listingId'],
    'addedQuantity': json['addedQuantity'],
  };
}

export function CreateBulkBatchPublishResponseMergedToJSON(value?: CreateBulkBatchPublishResponseMerged | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'listingId': value.listingId,
    'addedQuantity': value.addedQuantity,
  };
}

