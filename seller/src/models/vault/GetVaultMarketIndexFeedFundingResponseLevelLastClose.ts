import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexFeedFundingResponseLevelLastClose {
  day: string;
  value: number;
}

export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON(json: any): GetVaultMarketIndexFeedFundingResponseLevelLastClose {
  return GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedFundingResponseLevelLastClose {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': json['value'],
  };
}

export function GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON(value?: GetVaultMarketIndexFeedFundingResponseLevelLastClose | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
  };
}

