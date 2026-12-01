import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldHomeBuildingItem {
  slug: string;
  ownerName: string;
}

export function ListWorldHomeBuildingItemFromJSON(json: any): ListWorldHomeBuildingItem {
  return ListWorldHomeBuildingItemFromJSONTyped(json, false);
}

export function ListWorldHomeBuildingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldHomeBuildingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'ownerName': json['ownerName'],
  };
}

export function ListWorldHomeBuildingItemToJSON(value?: ListWorldHomeBuildingItem | null): any {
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

