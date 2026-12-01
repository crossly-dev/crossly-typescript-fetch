import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseVarUncovered {
  bookKey: string;
  title: string;
  ownDays: number;
}

export function GetVaultMarketRiskReportResponseVarUncoveredFromJSON(json: any): GetVaultMarketRiskReportResponseVarUncovered {
  return GetVaultMarketRiskReportResponseVarUncoveredFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseVarUncoveredFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVarUncovered {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'title': json['title'],
    'ownDays': json['ownDays'],
  };
}

export function GetVaultMarketRiskReportResponseVarUncoveredToJSON(value?: GetVaultMarketRiskReportResponseVarUncovered | null): any {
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
  };
}

