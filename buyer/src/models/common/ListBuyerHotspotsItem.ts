import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerHotspotsItem {
  platformListingId: string;
  x: number;
  y: number;
  label?: string | null;
  slug?: string | null;
  title?: string | null;
  priceCents: number;
  imageUrl?: string | null;
  available: boolean;
}

export function ListBuyerHotspotsItemFromJSON(json: any): ListBuyerHotspotsItem {
  return ListBuyerHotspotsItemFromJSONTyped(json, false);
}

export function ListBuyerHotspotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHotspotsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'x': json['x'],
    'y': json['y'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'available': json['available'],
  };
}

export function ListBuyerHotspotsItemToJSON(value?: ListBuyerHotspotsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'x': value.x,
    'y': value.y,
    'label': value.label,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'available': value.available,
  };
}

