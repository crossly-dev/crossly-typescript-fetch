import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
  count: number;
  cents: number;
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
  return GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1SummaryBought {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'cents': json['cents'],
  };
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1SummaryBought | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'cents': value.cents,
  };
}

