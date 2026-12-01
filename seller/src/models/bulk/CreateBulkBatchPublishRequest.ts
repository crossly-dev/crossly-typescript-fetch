import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchPublishRequest {
  /**
   * Omit = every publishable row (resolved + drafted).
   */
  itemIds?: Array<string>;
  /**
   * 'crossly' (Market) and/or connected platform ids. Empty = drafts only.
   */
  destinations?: Array<string>;
  /**
   * false = drafts only (nothing goes live); true = publish to destinations now.
   */
  live?: boolean;
  /**
   * Add quantity to an existing matching listing instead of making a twin. Default on.
   */
  mergeDuplicates?: boolean;
}

export function CreateBulkBatchPublishRequestFromJSON(json: any): CreateBulkBatchPublishRequest {
  return CreateBulkBatchPublishRequestFromJSONTyped(json, false);
}

export function CreateBulkBatchPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
    'destinations': !exists(json, 'destinations') ? undefined : json['destinations'],
    'live': !exists(json, 'live') ? undefined : json['live'],
    'mergeDuplicates': !exists(json, 'mergeDuplicates') ? undefined : json['mergeDuplicates'],
  };
}

export function CreateBulkBatchPublishRequestToJSON(value?: CreateBulkBatchPublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemIds': value.itemIds,
    'destinations': value.destinations,
    'live': value.live,
    'mergeDuplicates': value.mergeDuplicates,
  };
}

