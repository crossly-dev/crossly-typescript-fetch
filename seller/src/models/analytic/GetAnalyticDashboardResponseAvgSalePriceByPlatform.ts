import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseAvgSalePriceByPlatform {
  platform: string;
  avgPrice: number;
  count: number;
}

export function GetAnalyticDashboardResponseAvgSalePriceByPlatformFromJSON(json: any): GetAnalyticDashboardResponseAvgSalePriceByPlatform {
  return GetAnalyticDashboardResponseAvgSalePriceByPlatformFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseAvgSalePriceByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseAvgSalePriceByPlatform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'avgPrice': json['avgPrice'],
    'count': json['count'],
  };
}

export function GetAnalyticDashboardResponseAvgSalePriceByPlatformToJSON(value?: GetAnalyticDashboardResponseAvgSalePriceByPlatform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'avgPrice': value.avgPrice,
    'count': value.count,
  };
}

