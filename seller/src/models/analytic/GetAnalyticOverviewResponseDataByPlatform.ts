import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOverviewResponseDataByPlatform {
  platform: string;
  netSalesCents: number;
  netProfitCents: number;
  unitsSold: number;
  aspCents?: number | null;
  takeRate?: number | null;
  medianDaysToSell?: number | null;
  share: number;
  /**
   * The platform's marketplace fees on completed sales, in cents: the real sum, not netSales x takeRate.
   */
  feesCents: number;
  /**
   * Sales on this platform still waiting on details (excluded from the money above, never shown as $0).
   */
  pendingDetailsCount: number;
}

export function GetAnalyticOverviewResponseDataByPlatformFromJSON(json: any): GetAnalyticOverviewResponseDataByPlatform {
  return GetAnalyticOverviewResponseDataByPlatformFromJSONTyped(json, false);
}

export function GetAnalyticOverviewResponseDataByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataByPlatform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': json['netProfitCents'],
    'unitsSold': json['unitsSold'],
    'aspCents': !exists(json, 'aspCents') ? undefined : json['aspCents'],
    'takeRate': !exists(json, 'takeRate') ? undefined : json['takeRate'],
    'medianDaysToSell': !exists(json, 'medianDaysToSell') ? undefined : json['medianDaysToSell'],
    'share': json['share'],
    'feesCents': json['feesCents'],
    'pendingDetailsCount': json['pendingDetailsCount'],
  };
}

export function GetAnalyticOverviewResponseDataByPlatformToJSON(value?: GetAnalyticOverviewResponseDataByPlatform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
    'unitsSold': value.unitsSold,
    'aspCents': value.aspCents,
    'takeRate': value.takeRate,
    'medianDaysToSell': value.medianDaysToSell,
    'share': value.share,
    'feesCents': value.feesCents,
    'pendingDetailsCount': value.pendingDetailsCount,
  };
}

