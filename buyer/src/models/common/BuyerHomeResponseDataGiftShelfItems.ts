import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataGiftShelfItems {
  slug?: string | null;
  title: string;
  imageUrl?: string | null;
  priceCents: number;
  remaining: number;
}

export function BuyerHomeResponseDataGiftShelfItemsFromJSON(json: any): BuyerHomeResponseDataGiftShelfItems {
  return BuyerHomeResponseDataGiftShelfItemsFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataGiftShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGiftShelfItems {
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

export function BuyerHomeResponseDataGiftShelfItemsToJSON(value?: BuyerHomeResponseDataGiftShelfItems | null): any {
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

