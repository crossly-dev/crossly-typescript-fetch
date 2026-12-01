import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkDeleteRequest {
  ids: Array<string>;
  force?: boolean;
  deleteListings?: boolean;
}

export function CreateInventoryBulkDeleteRequestFromJSON(json: any): CreateInventoryBulkDeleteRequest {
  return CreateInventoryBulkDeleteRequestFromJSONTyped(json, false);
}

export function CreateInventoryBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkDeleteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
    'force': !exists(json, 'force') ? undefined : json['force'],
    'deleteListings': !exists(json, 'deleteListings') ? undefined : json['deleteListings'],
  };
}

export function CreateInventoryBulkDeleteRequestToJSON(value?: CreateInventoryBulkDeleteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
    'force': value.force,
    'deleteListings': value.deleteListings,
  };
}

