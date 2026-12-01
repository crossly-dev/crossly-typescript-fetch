import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportDraftRequest {
  inventoryItemIds?: Array<string>;
  platformListingIds?: Array<string>;
}

export function CreatePassportDraftRequestFromJSON(json: any): CreatePassportDraftRequest {
  return CreatePassportDraftRequestFromJSONTyped(json, false);
}

export function CreatePassportDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemIds': !exists(json, 'inventoryItemIds') ? undefined : json['inventoryItemIds'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
  };
}

export function CreatePassportDraftRequestToJSON(value?: CreatePassportDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemIds': value.inventoryItemIds,
    'platformListingIds': value.platformListingIds,
  };
}

