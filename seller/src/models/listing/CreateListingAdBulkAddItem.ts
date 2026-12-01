import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAdBulkAddItem {
  listingId: string;
  platformListingId?: string | null;
  ok: boolean;
  status: string;
  error?: string | null;
  /**
   * not_live: the listing has no active row on that marketplace (the form then keeps the intent for publish).
   */
  code?: string | null;
}

export function CreateListingAdBulkAddItemFromJSON(json: any): CreateListingAdBulkAddItem {
  return CreateListingAdBulkAddItemFromJSONTyped(json, false);
}

export function CreateListingAdBulkAddItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdBulkAddItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'ok': json['ok'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateListingAdBulkAddItemToJSON(value?: CreateListingAdBulkAddItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'ok': value.ok,
    'status': value.status,
    'error': value.error,
    'code': value.code,
  };
}

