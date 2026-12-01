import { exists, mapValues } from '../../runtime.ts';
/**
 * No platform: the master category ("Shoes", or { main, sub, sub2 }). With one: that marketplace's own
 * category id on its override.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesCategoryId {
  set: any | null;
  platform?: string;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesCategoryId {
  return CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesCategoryId {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCategoryIdToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesCategoryId | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'platform': value.platform,
  };
}

