import { exists, mapValues } from '../../runtime.ts';
export interface UpdateHotspotItem {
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

export function UpdateHotspotItemFromJSON(json: any): UpdateHotspotItem {
  return UpdateHotspotItemFromJSONTyped(json, false);
}

export function UpdateHotspotItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotItem {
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

export function UpdateHotspotItemToJSON(value?: UpdateHotspotItem | null): any {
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

