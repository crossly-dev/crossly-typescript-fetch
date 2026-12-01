import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerOffersItemItems {
  id: string;
  /**
   * Listing price now, in cents.
   */
  priceCents: number;
  slug?: string | null;
  title?: string | null;
  thumbnail?: string | null;
  status?: string | null;
}

export function ListBuyerOffersItemItemsFromJSON(json: any): ListBuyerOffersItemItems {
  return ListBuyerOffersItemItemsFromJSONTyped(json, false);
}

export function ListBuyerOffersItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOffersItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function ListBuyerOffersItemItemsToJSON(value?: ListBuyerOffersItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'priceCents': value.priceCents,
    'slug': value.slug,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'status': value.status,
  };
}

