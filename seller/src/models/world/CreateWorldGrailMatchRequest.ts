import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGrailMatchRequest {
  listingIds?: Array<string>;
  inventoryIds?: Array<string>;
  skuIds?: Array<string>;
}

export function CreateWorldGrailMatchRequestFromJSON(json: any): CreateWorldGrailMatchRequest {
  return CreateWorldGrailMatchRequestFromJSONTyped(json, false);
}

export function CreateWorldGrailMatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGrailMatchRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'inventoryIds': !exists(json, 'inventoryIds') ? undefined : json['inventoryIds'],
    'skuIds': !exists(json, 'skuIds') ? undefined : json['skuIds'],
  };
}

export function CreateWorldGrailMatchRequestToJSON(value?: CreateWorldGrailMatchRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'inventoryIds': value.inventoryIds,
    'skuIds': value.skuIds,
  };
}

