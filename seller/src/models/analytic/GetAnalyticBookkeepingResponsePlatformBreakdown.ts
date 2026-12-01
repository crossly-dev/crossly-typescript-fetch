import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticBookkeepingResponsePlatformBreakdown {
  platform: string;
  revenue: number;
  count: number;
  platformFees: number;
  netProfit: number;
  refunds: number;
  taxCollected: number;
}

export function GetAnalyticBookkeepingResponsePlatformBreakdownFromJSON(json: any): GetAnalyticBookkeepingResponsePlatformBreakdown {
  return GetAnalyticBookkeepingResponsePlatformBreakdownFromJSONTyped(json, false);
}

export function GetAnalyticBookkeepingResponsePlatformBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBookkeepingResponsePlatformBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'revenue': json['revenue'],
    'count': json['count'],
    'platformFees': json['platformFees'],
    'netProfit': json['netProfit'],
    'refunds': json['refunds'],
    'taxCollected': json['taxCollected'],
  };
}

export function GetAnalyticBookkeepingResponsePlatformBreakdownToJSON(value?: GetAnalyticBookkeepingResponsePlatformBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'revenue': value.revenue,
    'count': value.count,
    'platformFees': value.platformFees,
    'netProfit': value.netProfit,
    'refunds': value.refunds,
    'taxCollected': value.taxCollected,
  };
}

