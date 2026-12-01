import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingTagBulkRequest {
  listingIds: Array<string>;
  add?: Array<string>;
  remove?: Array<string>;
  /**
   * Compute what would change (and the tags on the selection) without writing.
   */
  dryRun?: boolean;
}

export function CreateListingTagBulkRequestFromJSON(json: any): CreateListingTagBulkRequest {
  return CreateListingTagBulkRequestFromJSONTyped(json, false);
}

export function CreateListingTagBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingTagBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'add': !exists(json, 'add') ? undefined : json['add'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateListingTagBulkRequestToJSON(value?: CreateListingTagBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'add': value.add,
    'remove': value.remove,
    'dryRun': value.dryRun,
  };
}

