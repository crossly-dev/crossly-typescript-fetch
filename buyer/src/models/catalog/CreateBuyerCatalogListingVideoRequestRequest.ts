import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCatalogListingVideoRequestRequest {
  note?: string | null;
}

export function CreateBuyerCatalogListingVideoRequestRequestFromJSON(json: any): CreateBuyerCatalogListingVideoRequestRequest {
  return CreateBuyerCatalogListingVideoRequestRequestFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingVideoRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingVideoRequestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateBuyerCatalogListingVideoRequestRequestToJSON(value?: CreateBuyerCatalogListingVideoRequestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
  };
}

