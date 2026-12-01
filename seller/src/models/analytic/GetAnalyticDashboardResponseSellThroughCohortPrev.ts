import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseSellThroughCohortPrev {
  rate?: number | null;
  n: number;
}

export function GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON(json: any): GetAnalyticDashboardResponseSellThroughCohortPrev {
  return GetAnalyticDashboardResponseSellThroughCohortPrevFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseSellThroughCohortPrevFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSellThroughCohortPrev {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'n': json['n'],
  };
}

export function GetAnalyticDashboardResponseSellThroughCohortPrevToJSON(value?: GetAnalyticDashboardResponseSellThroughCohortPrev | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rate': value.rate,
    'n': value.n,
  };
}

