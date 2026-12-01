import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingBoughtTogetherResponseDataItems {
  slug: string;
  title?: string | null;
  priceCents: number;
  image?: string | null;
  sameSeller: boolean;
}

export function GetBuyerListingBoughtTogetherResponseDataItemsFromJSON(json: any): GetBuyerListingBoughtTogetherResponseDataItems {
  return GetBuyerListingBoughtTogetherResponseDataItemsFromJSONTyped(json, false);
}

export function GetBuyerListingBoughtTogetherResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'priceCents': json['priceCents'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'sameSeller': json['sameSeller'],
  };
}

export function GetBuyerListingBoughtTogetherResponseDataItemsToJSON(value?: GetBuyerListingBoughtTogetherResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'image': value.image,
    'sameSeller': value.sameSeller,
  };
}

