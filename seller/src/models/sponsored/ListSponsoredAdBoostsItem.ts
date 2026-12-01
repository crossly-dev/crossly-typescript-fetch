import { exists, mapValues } from '../../runtime.ts';
export interface ListSponsoredAdBoostsItem {
  feesCents: number;
  sales: number;
  platformListingId: string;
  slug: string;
  title: string;
  thumbnail?: string | null;
  priceCents: number;
  suggestedBidCents: number;
  boostBps?: number | null;
}

export function ListSponsoredAdBoostsItemFromJSON(json: any): ListSponsoredAdBoostsItem {
  return ListSponsoredAdBoostsItemFromJSONTyped(json, false);
}

export function ListSponsoredAdBoostsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBoostsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'feesCents': json['feesCents'],
    'sales': json['sales'],
    'platformListingId': json['platformListingId'],
    'slug': json['slug'],
    'title': json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'priceCents': json['priceCents'],
    'suggestedBidCents': json['suggestedBidCents'],
    'boostBps': !exists(json, 'boostBps') ? undefined : json['boostBps'],
  };
}

export function ListSponsoredAdBoostsItemToJSON(value?: ListSponsoredAdBoostsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'feesCents': value.feesCents,
    'sales': value.sales,
    'platformListingId': value.platformListingId,
    'slug': value.slug,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'priceCents': value.priceCents,
    'suggestedBidCents': value.suggestedBidCents,
    'boostBps': value.boostBps,
  };
}

