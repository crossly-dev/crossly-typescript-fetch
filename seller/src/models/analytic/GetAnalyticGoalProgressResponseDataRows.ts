import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAnalyticGoalResponseData,
  CreateAnalyticGoalResponseDataFromJSON,
  CreateAnalyticGoalResponseDataFromJSONTyped,
  CreateAnalyticGoalResponseDataToJSON,
} from './CreateAnalyticGoalResponseData.ts';
import {
  GetAnalyticGoalProgressResponseDataRowsWindow,
  GetAnalyticGoalProgressResponseDataRowsWindowFromJSON,
  GetAnalyticGoalProgressResponseDataRowsWindowFromJSONTyped,
  GetAnalyticGoalProgressResponseDataRowsWindowToJSON,
} from './GetAnalyticGoalProgressResponseDataRowsWindow.ts';

export interface GetAnalyticGoalProgressResponseDataRows {
  goal: CreateAnalyticGoalResponseData;
  window: GetAnalyticGoalProgressResponseDataRowsWindow;
  actual: number;
  /**
   * Where the seller should be by now on a straight line through the period.
   */
  expectedLinear: number;
  /**
   * Where they should be by now on their own day-of-week pattern (last 90 days); the linear figure without history.
   */
  expectedWeighted: number;
  /**
   * `actual` carried to the end of the period at the weighted pace.
   */
  projected: number;
  /**
   * actual ÷ target, 0 or more (over 1 when exceeded).
   */
  progress: number;
  status: GetAnalyticGoalProgressResponseDataRowsStatusEnum;
  /**
   * True when the day-of-week weights came from the seller's history (enough sales days); false = linear.
   */
  weighted: boolean;
}

export enum GetAnalyticGoalProgressResponseDataRowsStatusEnum {
  Ahead = 'ahead',
  OnPace = 'on_pace',
  Behind = 'behind',
  Achieved = 'achieved',
  Upcoming = 'upcoming'
}

export function GetAnalyticGoalProgressResponseDataRowsFromJSON(json: any): GetAnalyticGoalProgressResponseDataRows {
  return GetAnalyticGoalProgressResponseDataRowsFromJSONTyped(json, false);
}

export function GetAnalyticGoalProgressResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'goal': CreateAnalyticGoalResponseDataFromJSON(json['goal']),
    'window': GetAnalyticGoalProgressResponseDataRowsWindowFromJSON(json['window']),
    'actual': json['actual'],
    'expectedLinear': json['expectedLinear'],
    'expectedWeighted': json['expectedWeighted'],
    'projected': json['projected'],
    'progress': json['progress'],
    'status': json['status'],
    'weighted': json['weighted'],
  };
}

export function GetAnalyticGoalProgressResponseDataRowsToJSON(value?: GetAnalyticGoalProgressResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'goal': CreateAnalyticGoalResponseDataToJSON(value.goal),
    'window': GetAnalyticGoalProgressResponseDataRowsWindowToJSON(value.window),
    'actual': value.actual,
    'expectedLinear': value.expectedLinear,
    'expectedWeighted': value.expectedWeighted,
    'projected': value.projected,
    'progress': value.progress,
    'status': value.status,
    'weighted': value.weighted,
  };
}

