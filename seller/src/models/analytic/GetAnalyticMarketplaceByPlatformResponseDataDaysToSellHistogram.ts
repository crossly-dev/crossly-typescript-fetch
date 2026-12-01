import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram {
  bucket: GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramBucketEnum;
  count: number;
}

export enum GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramBucketEnum {
  _03 = '0-3',
  _47 = '4-7',
  _814 = '8-14',
  _1530 = '15-30',
  _3160 = '31-60',
  _6190 = '61-90',
  _90 = '90+'
}

export function GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram {
  return GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bucket': json['bucket'],
    'count': json['count'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogramToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bucket': value.bucket,
    'count': value.count,
  };
}

