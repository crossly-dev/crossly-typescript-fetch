import { exists, mapValues } from '../../runtime.ts';
/**
 * A standard footer: `append` it (once) to every description, or `remove` it.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
  append?: string;
  remove?: string;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
  return CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'append': !exists(json, 'append') ? undefined : json['append'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooterToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesDescriptionFooter | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'append': value.append,
    'remove': value.remove,
  };
}

