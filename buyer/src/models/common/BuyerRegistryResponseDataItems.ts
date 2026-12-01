import { exists, mapValues } from '../../runtime.ts';
export interface BuyerRegistryResponseDataItems {
  platformListingId: string;
  slug: string;
  title: string;
  note?: string | null;
  priceCents: number;
  imageUrl: string;
  available: boolean;
  desired: number;
  purchased: number;
  remaining: number;
}

export function BuyerRegistryResponseDataItemsFromJSON(json: any): BuyerRegistryResponseDataItems {
  return BuyerRegistryResponseDataItemsFromJSONTyped(json, false);
}

export function BuyerRegistryResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRegistryResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'slug': json['slug'],
    'title': json['title'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'priceCents': json['priceCents'],
    'imageUrl': json['imageUrl'],
    'available': json['available'],
    'desired': json['desired'],
    'purchased': json['purchased'],
    'remaining': json['remaining'],
  };
}

export function BuyerRegistryResponseDataItemsToJSON(value?: BuyerRegistryResponseDataItems | null): any {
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
    'note': value.note,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'available': value.available,
    'desired': value.desired,
    'purchased': value.purchased,
    'remaining': value.remaining,
  };
}

