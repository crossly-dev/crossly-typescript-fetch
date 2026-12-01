import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerHomeBuildingItem {
  slug: string;
  ownerName: string;
}

export function ListBuyerHomeBuildingItemFromJSON(json: any): ListBuyerHomeBuildingItem {
  return ListBuyerHomeBuildingItemFromJSONTyped(json, false);
}

export function ListBuyerHomeBuildingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHomeBuildingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'ownerName': json['ownerName'],
  };
}

export function ListBuyerHomeBuildingItemToJSON(value?: ListBuyerHomeBuildingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'ownerName': value.ownerName,
  };
}

