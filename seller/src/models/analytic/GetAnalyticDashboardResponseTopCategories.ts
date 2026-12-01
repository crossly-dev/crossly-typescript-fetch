import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseTopCategories {
  name: string;
  count: number;
  revenue: number;
}

export function GetAnalyticDashboardResponseTopCategoriesFromJSON(json: any): GetAnalyticDashboardResponseTopCategories {
  return GetAnalyticDashboardResponseTopCategoriesFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseTopCategoriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseTopCategories {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'count': json['count'],
    'revenue': json['revenue'],
  };
}

export function GetAnalyticDashboardResponseTopCategoriesToJSON(value?: GetAnalyticDashboardResponseTopCategories | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'count': value.count,
    'revenue': value.revenue,
  };
}

