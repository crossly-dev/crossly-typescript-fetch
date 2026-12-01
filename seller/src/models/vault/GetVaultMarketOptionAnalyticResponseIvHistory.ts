import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseIvHistory {
  day: string;
  iv: number;
}

export function GetVaultMarketOptionAnalyticResponseIvHistoryFromJSON(json: any): GetVaultMarketOptionAnalyticResponseIvHistory {
  return GetVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseIvHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'iv': json['iv'],
  };
}

export function GetVaultMarketOptionAnalyticResponseIvHistoryToJSON(value?: GetVaultMarketOptionAnalyticResponseIvHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'iv': value.iv,
  };
}

