import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseCancelRate {
  current: number;
  previous: number;
}

export function GetAnalyticDashboardResponseCancelRateFromJSON(json: any): GetAnalyticDashboardResponseCancelRate {
  return GetAnalyticDashboardResponseCancelRateFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseCancelRateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseCancelRate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'current': json['current'],
    'previous': json['previous'],
  };
}

export function GetAnalyticDashboardResponseCancelRateToJSON(value?: GetAnalyticDashboardResponseCancelRate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'current': value.current,
    'previous': value.previous,
  };
}

