import { exists, mapValues } from '../../runtime.ts';
/**
 * `set` a SKU (null clears), or generate one per listing from a saved SKU preset's template.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesSku {
  set?: string | null;
  fromPreset?: string;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesSku {
  return CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesSkuFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesSku {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': !exists(json, 'set') ? undefined : json['set'],
    'fromPreset': !exists(json, 'fromPreset') ? undefined : json['fromPreset'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesSkuToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesSku | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'fromPreset': value.fromPreset,
  };
}

