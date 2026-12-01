import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
  hour: number;
  sales: number;
}

export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
  return GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataHeatmap {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hour': json['hour'],
    'sales': json['sales'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataHeatmapToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataHeatmap | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hour': value.hour,
    'sales': value.sales,
  };
}

