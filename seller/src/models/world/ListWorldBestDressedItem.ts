import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldBestDressedItem {
  name: string;
  profile?: string | null;
  loves: number;
}

export function ListWorldBestDressedItemFromJSON(json: any): ListWorldBestDressedItem {
  return ListWorldBestDressedItemFromJSONTyped(json, false);
}

export function ListWorldBestDressedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldBestDressedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'profile': !exists(json, 'profile') ? undefined : json['profile'],
    'loves': json['loves'],
  };
}

export function ListWorldBestDressedItemToJSON(value?: ListWorldBestDressedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'profile': value.profile,
    'loves': value.loves,
  };
}

