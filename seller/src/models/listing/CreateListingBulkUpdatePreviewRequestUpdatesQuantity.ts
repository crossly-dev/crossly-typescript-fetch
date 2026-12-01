import { exists, mapValues } from '../../runtime.ts';
/**
 * The listing's own advertised quantity (as the editor sets it): `set` it, or `adjust` it by +/- n (never
 * below 0).
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
  set?: number;
  adjust?: number;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
  return CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesQuantity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': !exists(json, 'set') ? undefined : json['set'],
    'adjust': !exists(json, 'adjust') ? undefined : json['adjust'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesQuantityToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesQuantity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'adjust': value.adjust,
  };
}

