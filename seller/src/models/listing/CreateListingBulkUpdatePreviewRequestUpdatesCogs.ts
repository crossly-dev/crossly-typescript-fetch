import { exists, mapValues } from '../../runtime.ts';
/**
 * What the seller paid, in dollars (null clears). Written to the listing's inventory item; never published.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesCogs {
  set: number | null;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCogsFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesCogs {
  return CreateListingBulkUpdatePreviewRequestUpdatesCogsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCogsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesCogs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesCogsToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesCogs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
  };
}

