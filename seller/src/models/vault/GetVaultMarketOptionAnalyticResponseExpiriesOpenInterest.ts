import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
  callMilli: number;
  putMilli: number;
}

export function GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json: any): GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
  return GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'callMilli': json['callMilli'],
    'putMilli': json['putMilli'],
  };
}

export function GetVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value?: GetVaultMarketOptionAnalyticResponseExpiriesOpenInterest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'callMilli': value.callMilli,
    'putMilli': value.putMilli,
  };
}

