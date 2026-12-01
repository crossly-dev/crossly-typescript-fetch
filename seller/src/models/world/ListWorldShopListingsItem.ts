import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldShopListingsItem {
  /**
   * Crossly shop slug — what `ListingId` holds in the place.
   */
  id: string;
  title: string;
  /**
   * Display price ("$48.00").
   */
  price: string;
  priceCents?: number | null;
  currency: string;
  imageUrl?: string | null;
}

export function ListWorldShopListingsItemFromJSON(json: any): ListWorldShopListingsItem {
  return ListWorldShopListingsItemFromJSONTyped(json, false);
}

export function ListWorldShopListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldShopListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'price': json['price'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'currency': json['currency'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListWorldShopListingsItemToJSON(value?: ListWorldShopListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'price': value.price,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'imageUrl': value.imageUrl,
  };
}

