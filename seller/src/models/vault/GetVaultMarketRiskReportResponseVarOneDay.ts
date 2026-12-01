import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRiskReportResponseVarOneDayP95,
  GetVaultMarketRiskReportResponseVarOneDayP95FromJSON,
  GetVaultMarketRiskReportResponseVarOneDayP95FromJSONTyped,
  GetVaultMarketRiskReportResponseVarOneDayP95ToJSON,
} from './GetVaultMarketRiskReportResponseVarOneDayP95.ts';

export interface GetVaultMarketRiskReportResponseVarOneDay {
  p95: GetVaultMarketRiskReportResponseVarOneDayP95;
  p99: GetVaultMarketRiskReportResponseVarOneDayP95;
}

export function GetVaultMarketRiskReportResponseVarOneDayFromJSON(json: any): GetVaultMarketRiskReportResponseVarOneDay {
  return GetVaultMarketRiskReportResponseVarOneDayFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseVarOneDayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVarOneDay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'p95': GetVaultMarketRiskReportResponseVarOneDayP95FromJSON(json['p95']),
    'p99': GetVaultMarketRiskReportResponseVarOneDayP95FromJSON(json['p99']),
  };
}

export function GetVaultMarketRiskReportResponseVarOneDayToJSON(value?: GetVaultMarketRiskReportResponseVarOneDay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'p95': GetVaultMarketRiskReportResponseVarOneDayP95ToJSON(value.p95),
    'p99': GetVaultMarketRiskReportResponseVarOneDayP95ToJSON(value.p99),
  };
}

