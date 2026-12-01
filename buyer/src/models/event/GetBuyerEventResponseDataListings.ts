import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerEventResponseDataListings {
  slug: string;
  title: string;
  priceCents: number;
  thumbnail?: string | null;
}

export function GetBuyerEventResponseDataListingsFromJSON(json: any): GetBuyerEventResponseDataListings {
  return GetBuyerEventResponseDataListingsFromJSONTyped(json, false);
}

export function GetBuyerEventResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
  };
}

export function GetBuyerEventResponseDataListingsToJSON(value?: GetBuyerEventResponseDataListings | null): any {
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
    'thumbnail': value.thumbnail,
  };
}

