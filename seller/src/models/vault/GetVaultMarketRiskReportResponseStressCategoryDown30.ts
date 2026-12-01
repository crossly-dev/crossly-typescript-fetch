import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseStressCategoryDown30 {
  byCategory: Array<{ [key: string]: any; }>;
  worst: string;
  marginCalls: Array<{ [key: string]: any; }>;
}

export function GetVaultMarketRiskReportResponseStressCategoryDown30FromJSON(json: any): GetVaultMarketRiskReportResponseStressCategoryDown30 {
  return GetVaultMarketRiskReportResponseStressCategoryDown30FromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseStressCategoryDown30FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStressCategoryDown30 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'byCategory': json['byCategory'],
    'worst': json['worst'],
    'marginCalls': json['marginCalls'],
  };
}

export function GetVaultMarketRiskReportResponseStressCategoryDown30ToJSON(value?: GetVaultMarketRiskReportResponseStressCategoryDown30 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'byCategory': value.byCategory,
    'worst': value.worst,
    'marginCalls': value.marginCalls,
  };
}

