import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportRequest {
  platformListingId?: string;
  inventoryItemId?: string;
  tagUid?: string;
}

export function CreatePassportRequestFromJSON(json: any): CreatePassportRequest {
  return CreatePassportRequestFromJSONTyped(json, false);
}

export function CreatePassportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'tagUid': !exists(json, 'tagUid') ? undefined : json['tagUid'],
  };
}

export function CreatePassportRequestToJSON(value?: CreatePassportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'inventoryItemId': value.inventoryItemId,
    'tagUid': value.tagUid,
  };
}

