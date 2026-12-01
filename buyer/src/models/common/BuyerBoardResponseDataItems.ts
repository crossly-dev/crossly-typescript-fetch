import { exists, mapValues } from '../../runtime.ts';
export interface BuyerBoardResponseDataItems {
  platformListingId: string;
  slug?: string | null;
  title?: string | null;
  priceCents: number;
  imageUrl?: string | null;
  available: boolean;
  x: number;
  y: number;
  w: number;
  z: number;
  note?: string | null;
}

export function BuyerBoardResponseDataItemsFromJSON(json: any): BuyerBoardResponseDataItems {
  return BuyerBoardResponseDataItemsFromJSONTyped(json, false);
}

export function BuyerBoardResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'available': json['available'],
    'x': json['x'],
    'y': json['y'],
    'w': json['w'],
    'z': json['z'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function BuyerBoardResponseDataItemsToJSON(value?: BuyerBoardResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'available': value.available,
    'x': value.x,
    'y': value.y,
    'w': value.w,
    'z': value.z,
    'note': value.note,
  };
}

