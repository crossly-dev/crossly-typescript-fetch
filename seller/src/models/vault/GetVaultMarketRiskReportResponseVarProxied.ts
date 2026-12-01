import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseVarProxied {
  bookKey: string;
  title: string;
  ownDays: number;
  index?: string | null;
}

export function GetVaultMarketRiskReportResponseVarProxiedFromJSON(json: any): GetVaultMarketRiskReportResponseVarProxied {
  return GetVaultMarketRiskReportResponseVarProxiedFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseVarProxiedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVarProxied {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'title': json['title'],
    'ownDays': json['ownDays'],
    'index': !exists(json, 'index') ? undefined : json['index'],
  };
}

export function GetVaultMarketRiskReportResponseVarProxiedToJSON(value?: GetVaultMarketRiskReportResponseVarProxied | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'title': value.title,
    'ownDays': value.ownDays,
    'index': value.index,
  };
}

