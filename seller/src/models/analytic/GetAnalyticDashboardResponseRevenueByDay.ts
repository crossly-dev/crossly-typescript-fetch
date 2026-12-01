import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseRevenueByDay {
  date: string;
  revenue: number;
  profit: number;
  listings: number;
}

export function GetAnalyticDashboardResponseRevenueByDayFromJSON(json: any): GetAnalyticDashboardResponseRevenueByDay {
  return GetAnalyticDashboardResponseRevenueByDayFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseRevenueByDayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseRevenueByDay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'revenue': json['revenue'],
    'profit': json['profit'],
    'listings': json['listings'],
  };
}

export function GetAnalyticDashboardResponseRevenueByDayToJSON(value?: GetAnalyticDashboardResponseRevenueByDay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'revenue': value.revenue,
    'profit': value.profit,
    'listings': value.listings,
  };
}

