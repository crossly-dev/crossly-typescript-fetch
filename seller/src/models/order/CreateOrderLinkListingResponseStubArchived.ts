import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLinkListingResponseStubArchived {
  listingId: string;
  platformListingId?: string | null;
  inventoryItemId?: string | null;
}

export function CreateOrderLinkListingResponseStubArchivedFromJSON(json: any): CreateOrderLinkListingResponseStubArchived {
  return CreateOrderLinkListingResponseStubArchivedFromJSONTyped(json, false);
}

export function CreateOrderLinkListingResponseStubArchivedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLinkListingResponseStubArchived {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
  };
}

export function CreateOrderLinkListingResponseStubArchivedToJSON(value?: CreateOrderLinkListingResponseStubArchived | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'inventoryItemId': value.inventoryItemId,
  };
}

