import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseConcentrationByShelf {
  site: string;
  valueCents: number;
  shareBps: number;
}

export function GetVaultMarketRiskReportResponseConcentrationByShelfFromJSON(json: any): GetVaultMarketRiskReportResponseConcentrationByShelf {
  return GetVaultMarketRiskReportResponseConcentrationByShelfFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseConcentrationByShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseConcentrationByShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'site': json['site'],
    'valueCents': json['valueCents'],
    'shareBps': json['shareBps'],
  };
}

export function GetVaultMarketRiskReportResponseConcentrationByShelfToJSON(value?: GetVaultMarketRiskReportResponseConcentrationByShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'site': value.site,
    'valueCents': value.valueCents,
    'shareBps': value.shareBps,
  };
}

