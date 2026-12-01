import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSetGoalBasketsItemCounts {
  working: number;
  filled: number;
  cancelled: number;
  rejected: number;
}

export function ListVaultMarketSetGoalBasketsItemCountsFromJSON(json: any): ListVaultMarketSetGoalBasketsItemCounts {
  return ListVaultMarketSetGoalBasketsItemCountsFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalBasketsItemCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalBasketsItemCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'working': json['working'],
    'filled': json['filled'],
    'cancelled': json['cancelled'],
    'rejected': json['rejected'],
  };
}

export function ListVaultMarketSetGoalBasketsItemCountsToJSON(value?: ListVaultMarketSetGoalBasketsItemCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'working': value.working,
    'filled': value.filled,
    'cancelled': value.cancelled,
    'rejected': value.rejected,
  };
}

