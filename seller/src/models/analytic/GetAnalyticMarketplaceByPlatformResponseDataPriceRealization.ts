import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataPriceRealization {
  bucket: GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationBucketEnum;
  count: number;
}

export enum GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationBucketEnum {
  _70 = '<70%',
  _7080 = '70-80%',
  _8090 = '80-90%',
  _90100 = '90-100%',
  _100 = '>=100%'
}

export function GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataPriceRealization {
  return GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataPriceRealization {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bucket': json['bucket'],
    'count': json['count'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataPriceRealizationToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataPriceRealization | null): any {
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

