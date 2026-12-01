import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSetGoalBasketPlanResponseLegs {
  skuId: string;
  number: number;
  title: string;
  bookKey: string;
  markCents: number;
  limitCents: number;
  costCents: number;
}

export function GetVaultMarketSetGoalBasketPlanResponseLegsFromJSON(json: any): GetVaultMarketSetGoalBasketPlanResponseLegs {
  return GetVaultMarketSetGoalBasketPlanResponseLegsFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalBasketPlanResponseLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalBasketPlanResponseLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'number': json['number'],
    'title': json['title'],
    'bookKey': json['bookKey'],
    'markCents': json['markCents'],
    'limitCents': json['limitCents'],
    'costCents': json['costCents'],
  };
}

export function GetVaultMarketSetGoalBasketPlanResponseLegsToJSON(value?: GetVaultMarketSetGoalBasketPlanResponseLegs | null): any {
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
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'limitCents': value.limitCents,
    'costCents': value.costCents,
  };
}

