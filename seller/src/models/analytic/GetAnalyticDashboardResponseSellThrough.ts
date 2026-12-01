import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticDashboardResponseSellThrough {
  rate?: number | null;
  cohortSize: number;
  cohortSold: number;
  maturityDays: number;
  tooYoungToJudge: boolean;
  immature: number;
}

export function GetAnalyticDashboardResponseSellThroughFromJSON(json: any): GetAnalyticDashboardResponseSellThrough {
  return GetAnalyticDashboardResponseSellThroughFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseSellThroughFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSellThrough {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'cohortSize': json['cohortSize'],
    'cohortSold': json['cohortSold'],
    'maturityDays': json['maturityDays'],
    'tooYoungToJudge': json['tooYoungToJudge'],
    'immature': json['immature'],
  };
}

export function GetAnalyticDashboardResponseSellThroughToJSON(value?: GetAnalyticDashboardResponseSellThrough | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rate': value.rate,
    'cohortSize': value.cohortSize,
    'cohortSold': value.cohortSold,
    'maturityDays': value.maturityDays,
    'tooYoungToJudge': value.tooYoungToJudge,
    'immature': value.immature,
  };
}

