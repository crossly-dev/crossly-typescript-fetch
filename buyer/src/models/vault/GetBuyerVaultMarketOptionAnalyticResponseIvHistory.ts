import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
  day: string;
  iv: number;
}

export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
  return GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseIvHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'iv': json['iv'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseIvHistoryToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseIvHistory | null): any {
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

