import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
  listingId: string;
  title: string;
  daysLive: number;
  views?: number | null;
  favorites?: number | null;
  priceCents?: number | null;
}

export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
  return GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': json['title'],
    'daysLive': json['daysLive'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataAtRisk | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'daysLive': value.daysLive,
    'views': value.views,
    'favorites': value.favorites,
    'priceCents': value.priceCents,
  };
}

