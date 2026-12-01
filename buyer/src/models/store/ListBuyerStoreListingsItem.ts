import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerStoreListingsItem {
  id: string;
  slug: string;
  title: string;
  priceCents: number;
  compareAtCents?: number | null;
  currency: string;
  imageUrl?: string | null;
  href: string;
  badges?: Array<string> | null;
  rentable?: boolean | null;
}

export function ListBuyerStoreListingsItemFromJSON(json: any): ListBuyerStoreListingsItem {
  return ListBuyerStoreListingsItemFromJSONTyped(json, false);
}

export function ListBuyerStoreListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'currency': json['currency'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'href': json['href'],
    'badges': !exists(json, 'badges') ? undefined : json['badges'],
    'rentable': !exists(json, 'rentable') ? undefined : json['rentable'],
  };
}

export function ListBuyerStoreListingsItemToJSON(value?: ListBuyerStoreListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'compareAtCents': value.compareAtCents,
    'currency': value.currency,
    'imageUrl': value.imageUrl,
    'href': value.href,
    'badges': value.badges,
    'rentable': value.rentable,
  };
}

