import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDuplicateResponseCopies {
  listingId: string;
  inventoryItemId?: string | null;
}

export function CreateListingDuplicateResponseCopiesFromJSON(json: any): CreateListingDuplicateResponseCopies {
  return CreateListingDuplicateResponseCopiesFromJSONTyped(json, false);
}

export function CreateListingDuplicateResponseCopiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDuplicateResponseCopies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
  };
}

export function CreateListingDuplicateResponseCopiesToJSON(value?: CreateListingDuplicateResponseCopies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
  };
}

