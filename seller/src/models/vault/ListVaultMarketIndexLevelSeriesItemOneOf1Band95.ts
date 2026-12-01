import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexLevelSeriesItemOneOf1Band95 {
  low: number;
  high: number;
}

export function ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSON(json: any): ListVaultMarketIndexLevelSeriesItemOneOf1Band95 {
  return ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSONTyped(json, false);
}

export function ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexLevelSeriesItemOneOf1Band95 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'low': json['low'],
    'high': json['high'],
  };
}

export function ListVaultMarketIndexLevelSeriesItemOneOf1Band95ToJSON(value?: ListVaultMarketIndexLevelSeriesItemOneOf1Band95 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'low': value.low,
    'high': value.high,
  };
}

