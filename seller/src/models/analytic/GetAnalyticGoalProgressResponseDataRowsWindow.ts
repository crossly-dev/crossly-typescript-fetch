import { exists, mapValues } from '../../runtime.ts';
/**
 * The current period, [from, to] inclusive local dates (from is the goal's start when it began mid-period).
 */
export interface GetAnalyticGoalProgressResponseDataRowsWindow {
  from: string;
  to: string;
  daysTotal: number;
  daysElapsed: number;
}

export function GetAnalyticGoalProgressResponseDataRowsWindowFromJSON(json: any): GetAnalyticGoalProgressResponseDataRowsWindow {
  return GetAnalyticGoalProgressResponseDataRowsWindowFromJSONTyped(json, false);
}

export function GetAnalyticGoalProgressResponseDataRowsWindowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponseDataRowsWindow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'daysTotal': json['daysTotal'],
    'daysElapsed': json['daysElapsed'],
  };
}

export function GetAnalyticGoalProgressResponseDataRowsWindowToJSON(value?: GetAnalyticGoalProgressResponseDataRowsWindow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'daysTotal': value.daysTotal,
    'daysElapsed': value.daysElapsed,
  };
}

