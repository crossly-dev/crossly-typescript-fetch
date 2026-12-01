import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponseGiftShelfItems {
  slug?: string | null;
  title: string;
  imageUrl?: string | null;
  priceCents: number;
  remaining: number;
}

export function GetHomeResponseGiftShelfItemsFromJSON(json: any): GetHomeResponseGiftShelfItems {
  return GetHomeResponseGiftShelfItemsFromJSONTyped(json, false);
}

export function GetHomeResponseGiftShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseGiftShelfItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': json['priceCents'],
    'remaining': json['remaining'],
  };
}

export function GetHomeResponseGiftShelfItemsToJSON(value?: GetHomeResponseGiftShelfItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'remaining': value.remaining,
  };
}

