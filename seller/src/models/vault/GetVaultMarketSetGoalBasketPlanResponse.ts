import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSetGoalBasketPlanResponseLegs,
  GetVaultMarketSetGoalBasketPlanResponseLegsFromJSON,
  GetVaultMarketSetGoalBasketPlanResponseLegsFromJSONTyped,
  GetVaultMarketSetGoalBasketPlanResponseLegsToJSON,
} from './GetVaultMarketSetGoalBasketPlanResponseLegs.ts';
import {
  GetVaultMarketSetGoalBasketPlanResponseSkipped,
  GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSON,
  GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSONTyped,
  GetVaultMarketSetGoalBasketPlanResponseSkippedToJSON,
} from './GetVaultMarketSetGoalBasketPlanResponseSkipped.ts';

export interface GetVaultMarketSetGoalBasketPlanResponse {
  budgetCents: number;
  maxBpsOverMark: number;
  feeBoundBps: number;
  legs: Array<GetVaultMarketSetGoalBasketPlanResponseLegs>;
  skipped: Array<GetVaultMarketSetGoalBasketPlanResponseSkipped>;
  /**
   * Every leg's cost added up: never more than the budget.
   */
  committedCents: number;
  leftCents: number;
  missing: number;
  goalId: string;
  complete: boolean;
  held: number;
  total: number;
}

export function GetVaultMarketSetGoalBasketPlanResponseFromJSON(json: any): GetVaultMarketSetGoalBasketPlanResponse {
  return GetVaultMarketSetGoalBasketPlanResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalBasketPlanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalBasketPlanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'budgetCents': json['budgetCents'],
    'maxBpsOverMark': json['maxBpsOverMark'],
    'feeBoundBps': json['feeBoundBps'],
    'legs': ((json['legs'] as Array<any>).map(GetVaultMarketSetGoalBasketPlanResponseLegsFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSON)),
    'committedCents': json['committedCents'],
    'leftCents': json['leftCents'],
    'missing': json['missing'],
    'goalId': json['goalId'],
    'complete': json['complete'],
    'held': json['held'],
    'total': json['total'],
  };
}

export function GetVaultMarketSetGoalBasketPlanResponseToJSON(value?: GetVaultMarketSetGoalBasketPlanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'budgetCents': value.budgetCents,
    'maxBpsOverMark': value.maxBpsOverMark,
    'feeBoundBps': value.feeBoundBps,
    'legs': ((value.legs as Array<any>).map(GetVaultMarketSetGoalBasketPlanResponseLegsToJSON)),
    'skipped': ((value.skipped as Array<any>).map(GetVaultMarketSetGoalBasketPlanResponseSkippedToJSON)),
    'committedCents': value.committedCents,
    'leftCents': value.leftCents,
    'missing': value.missing,
    'goalId': value.goalId,
    'complete': value.complete,
    'held': value.held,
    'total': value.total,
  };
}

