import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
  symbol: string;
  kind?: string | null;
  why: string;
}

export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
  return GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'why': json['why'],
  };
}

export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmNotInScenario | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'kind': value.kind,
    'why': value.why,
  };
}

