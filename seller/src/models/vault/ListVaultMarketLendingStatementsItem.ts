import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketLendingStatementsItem {
  day: string;
  loans: number;
  belowFloor: number;
  minCoverageBps?: number | null;
}

export function ListVaultMarketLendingStatementsItemFromJSON(json: any): ListVaultMarketLendingStatementsItem {
  return ListVaultMarketLendingStatementsItemFromJSONTyped(json, false);
}

export function ListVaultMarketLendingStatementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLendingStatementsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'loans': json['loans'],
    'belowFloor': json['belowFloor'],
    'minCoverageBps': !exists(json, 'minCoverageBps') ? undefined : json['minCoverageBps'],
  };
}

export function ListVaultMarketLendingStatementsItemToJSON(value?: ListVaultMarketLendingStatementsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'loans': value.loans,
    'belowFloor': value.belowFloor,
    'minCoverageBps': value.minCoverageBps,
  };
}

