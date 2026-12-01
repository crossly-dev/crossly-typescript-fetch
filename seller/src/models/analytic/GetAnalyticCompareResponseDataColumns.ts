import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticCompareResponseDataColumns {
  listingId: string;
  title: string;
  imageUrl?: string | null;
  priceCents?: number | null;
  status: string;
  photoCount: number;
  titleLength: number;
  descriptionLength: number;
  qualityScore: number;
  channels: Array<string>;
  daysListed?: number | null;
  views?: number | null;
  favorites?: number | null;
  offers: number;
  favoriteRate?: number | null;
  viewToOfferRate?: number | null;
  sold: boolean;
  daysToSell?: number | null;
  netProfitCents?: number | null;
  viewsPerDay?: number | null;
}

export function GetAnalyticCompareResponseDataColumnsFromJSON(json: any): GetAnalyticCompareResponseDataColumns {
  return GetAnalyticCompareResponseDataColumnsFromJSONTyped(json, false);
}

export function GetAnalyticCompareResponseDataColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseDataColumns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'status': json['status'],
    'photoCount': json['photoCount'],
    'titleLength': json['titleLength'],
    'descriptionLength': json['descriptionLength'],
    'qualityScore': json['qualityScore'],
    'channels': json['channels'],
    'daysListed': !exists(json, 'daysListed') ? undefined : json['daysListed'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'offers': json['offers'],
    'favoriteRate': !exists(json, 'favoriteRate') ? undefined : json['favoriteRate'],
    'viewToOfferRate': !exists(json, 'viewToOfferRate') ? undefined : json['viewToOfferRate'],
    'sold': json['sold'],
    'daysToSell': !exists(json, 'daysToSell') ? undefined : json['daysToSell'],
    'netProfitCents': !exists(json, 'netProfitCents') ? undefined : json['netProfitCents'],
    'viewsPerDay': !exists(json, 'viewsPerDay') ? undefined : json['viewsPerDay'],
  };
}

export function GetAnalyticCompareResponseDataColumnsToJSON(value?: GetAnalyticCompareResponseDataColumns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'status': value.status,
    'photoCount': value.photoCount,
    'titleLength': value.titleLength,
    'descriptionLength': value.descriptionLength,
    'qualityScore': value.qualityScore,
    'channels': value.channels,
    'daysListed': value.daysListed,
    'views': value.views,
    'favorites': value.favorites,
    'offers': value.offers,
    'favoriteRate': value.favoriteRate,
    'viewToOfferRate': value.viewToOfferRate,
    'sold': value.sold,
    'daysToSell': value.daysToSell,
    'netProfitCents': value.netProfitCents,
    'viewsPerDay': value.viewsPerDay,
  };
}

