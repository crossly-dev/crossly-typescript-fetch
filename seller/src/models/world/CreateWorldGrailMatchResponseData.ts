import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGrailMatchResponseData {
  listingIds: Array<string>;
  inventoryIds: Array<string>;
  skuIds: Array<string>;
}

export function CreateWorldGrailMatchResponseDataFromJSON(json: any): CreateWorldGrailMatchResponseData {
  return CreateWorldGrailMatchResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGrailMatchResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGrailMatchResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'inventoryIds': json['inventoryIds'],
    'skuIds': json['skuIds'],
  };
}

export function CreateWorldGrailMatchResponseDataToJSON(value?: CreateWorldGrailMatchResponseData | null): any {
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

