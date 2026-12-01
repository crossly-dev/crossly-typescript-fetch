import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPublishTaskRetryRequest {
  taskIds: Array<string>;
  /**
   * Accept the marketplace's over-quota fee (eBay's free tier), as the bulk routes take it.
   */
  confirmOverFreeQuota?: boolean;
}

export function CreateListingPublishTaskRetryRequestFromJSON(json: any): CreateListingPublishTaskRetryRequest {
  return CreateListingPublishTaskRetryRequestFromJSONTyped(json, false);
}

export function CreateListingPublishTaskRetryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'taskIds': json['taskIds'],
    'confirmOverFreeQuota': !exists(json, 'confirmOverFreeQuota') ? undefined : json['confirmOverFreeQuota'],
  };
}

export function CreateListingPublishTaskRetryRequestToJSON(value?: CreateListingPublishTaskRetryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'taskIds': value.taskIds,
    'confirmOverFreeQuota': value.confirmOverFreeQuota,
  };
}

