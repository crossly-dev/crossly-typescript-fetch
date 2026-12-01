import { exists, mapValues } from '../../runtime.ts';
/**
 * `set` replaces the tags; `add` / `remove` edit them (case-insensitive, order kept).
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesTags {
  add?: Array<string>;
  remove?: Array<string>;
  set?: Array<string>;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesTags {
  return CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesTags {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'add': !exists(json, 'add') ? undefined : json['add'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
    'set': !exists(json, 'set') ? undefined : json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTagsToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesTags | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'add': value.add,
    'remove': value.remove,
    'set': value.set,
  };
}

