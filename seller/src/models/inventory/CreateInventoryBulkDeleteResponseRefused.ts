import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkDeleteResponseRefused {
  inventoryItemId: string;
  platform: string;
  platformListingDbId: string;
  listingId: string;
  code: string;
  reason: string;
}

export function CreateInventoryBulkDeleteResponseRefusedFromJSON(json: any): CreateInventoryBulkDeleteResponseRefused {
  return CreateInventoryBulkDeleteResponseRefusedFromJSONTyped(json, false);
}

export function CreateInventoryBulkDeleteResponseRefusedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkDeleteResponseRefused {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'platform': json['platform'],
    'platformListingDbId': json['platformListingDbId'],
    'listingId': json['listingId'],
    'code': json['code'],
    'reason': json['reason'],
  };
}

export function CreateInventoryBulkDeleteResponseRefusedToJSON(value?: CreateInventoryBulkDeleteResponseRefused | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'platform': value.platform,
    'platformListingDbId': value.platformListingDbId,
    'listingId': value.listingId,
    'code': value.code,
    'reason': value.reason,
  };
}

