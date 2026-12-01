import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerGiftFinderItem {
  slug: string;
  priceCents: number;
  title?: string | null;
  thumbnail?: string | null;
  salePriceCents?: number | null;
}

export function ListBuyerGiftFinderItemFromJSON(json: any): ListBuyerGiftFinderItem {
  return ListBuyerGiftFinderItemFromJSONTyped(json, false);
}

export function ListBuyerGiftFinderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftFinderItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'priceCents': json['priceCents'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'salePriceCents': !exists(json, 'salePriceCents') ? undefined : json['salePriceCents'],
  };
}

export function ListBuyerGiftFinderItemToJSON(value?: ListBuyerGiftFinderItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'priceCents': value.priceCents,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'salePriceCents': value.salePriceCents,
  };
}

