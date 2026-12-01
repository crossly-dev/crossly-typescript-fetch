import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSetGoalBasketPlanResponseSkipped {
  skuId: string;
  number: number;
  title: string;
  reason: GetVaultMarketSetGoalBasketPlanResponseSkippedReasonEnum;
  text: string;
}

export enum GetVaultMarketSetGoalBasketPlanResponseSkippedReasonEnum {
  NoPrice = 'no_price',
  TooMany = 'too_many',
  OverBudget = 'over_budget',
  NotChosen = 'not_chosen'
}

export function GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSON(json: any): GetVaultMarketSetGoalBasketPlanResponseSkipped {
  return GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalBasketPlanResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalBasketPlanResponseSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'number': json['number'],
    'title': json['title'],
    'reason': json['reason'],
    'text': json['text'],
  };
}

export function GetVaultMarketSetGoalBasketPlanResponseSkippedToJSON(value?: GetVaultMarketSetGoalBasketPlanResponseSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'number': value.number,
    'title': value.title,
    'reason': value.reason,
    'text': value.text,
  };
}

