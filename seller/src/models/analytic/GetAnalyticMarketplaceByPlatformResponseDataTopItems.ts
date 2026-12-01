import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataTopItems {
  listingId?: string | null;
  saleId: string;
  title: string;
  imageUrl?: string | null;
  platform: string;
  netSalesCents: number;
  netProfitCents?: number | null;
  soldAt: string;
}

export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataTopItems {
  return GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataTopItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'saleId': json['saleId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'platform': json['platform'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': !exists(json, 'netProfitCents') ? undefined : json['netProfitCents'],
    'soldAt': json['soldAt'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataTopItemsToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataTopItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'saleId': value.saleId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'platform': value.platform,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
    'soldAt': value.soldAt,
  };
}

