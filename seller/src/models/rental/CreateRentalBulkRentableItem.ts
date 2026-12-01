import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalBulkRentableItem {
  listingId: string;
  ok: boolean;
  platformListingId?: string | null;
  problem?: string | null;
}

export function CreateRentalBulkRentableItemFromJSON(json: any): CreateRentalBulkRentableItem {
  return CreateRentalBulkRentableItemFromJSONTyped(json, false);
}

export function CreateRentalBulkRentableItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalBulkRentableItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'ok': json['ok'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
  };
}

export function CreateRentalBulkRentableItemToJSON(value?: CreateRentalBulkRentableItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'ok': value.ok,
    'platformListingId': value.platformListingId,
    'problem': value.problem,
  };
}

