import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerPartiesItem {
  id: string;
  slug: string;
  theme: string;
  startsAt: string;
  endsAt: string;
  status: string;
}

export function ListBuyerPartiesItemFromJSON(json: any): ListBuyerPartiesItem {
  return ListBuyerPartiesItemFromJSONTyped(json, false);
}

export function ListBuyerPartiesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPartiesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'theme': json['theme'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
  };
}

export function ListBuyerPartiesItemToJSON(value?: ListBuyerPartiesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'theme': value.theme,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'status': value.status,
  };
}

