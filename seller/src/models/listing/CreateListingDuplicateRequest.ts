import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDuplicateRequest {
  /**
   * Drafts to make (default 1).
   */
  count?: number;
  /**
   * Copy the photos and video (default true).
   */
  keepPhotos?: boolean;
  /**
   * Copy the per-marketplace overrides (default true).
   */
  keepPlatformOverrides?: boolean;
  /**
   * Leave the copy's SKU empty (default true); false keeps the original's.
   */
  resetSku?: boolean;
  /**
   * 'none' (default) no inventory item, 'same' share the original's stock, 'new' a new item per copy.
   */
  inventory?: CreateListingDuplicateRequestInventoryEnum;
}

export enum CreateListingDuplicateRequestInventoryEnum {
  Same = 'same',
  New = 'new',
  None = 'none'
}

export function CreateListingDuplicateRequestFromJSON(json: any): CreateListingDuplicateRequest {
  return CreateListingDuplicateRequestFromJSONTyped(json, false);
}

export function CreateListingDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDuplicateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': !exists(json, 'count') ? undefined : json['count'],
    'keepPhotos': !exists(json, 'keepPhotos') ? undefined : json['keepPhotos'],
    'keepPlatformOverrides': !exists(json, 'keepPlatformOverrides') ? undefined : json['keepPlatformOverrides'],
    'resetSku': !exists(json, 'resetSku') ? undefined : json['resetSku'],
    'inventory': !exists(json, 'inventory') ? undefined : json['inventory'],
  };
}

export function CreateListingDuplicateRequestToJSON(value?: CreateListingDuplicateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'keepPhotos': value.keepPhotos,
    'keepPlatformOverrides': value.keepPlatformOverrides,
    'resetSku': value.resetSku,
    'inventory': value.inventory,
  };
}

