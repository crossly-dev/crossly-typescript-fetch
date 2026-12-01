import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRiskReportResponseLvarOneDayP95,
  GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON,
  GetVaultMarketRiskReportResponseLvarOneDayP95FromJSONTyped,
  GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON,
} from './GetVaultMarketRiskReportResponseLvarOneDayP95.ts';

export interface GetVaultMarketRiskReportResponseLvarOneDay {
  p95: GetVaultMarketRiskReportResponseLvarOneDayP95;
  p99: GetVaultMarketRiskReportResponseLvarOneDayP95;
}

export function GetVaultMarketRiskReportResponseLvarOneDayFromJSON(json: any): GetVaultMarketRiskReportResponseLvarOneDay {
  return GetVaultMarketRiskReportResponseLvarOneDayFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseLvarOneDayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseLvarOneDay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'p95': GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON(json['p95']),
    'p99': GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON(json['p99']),
  };
}

export function GetVaultMarketRiskReportResponseLvarOneDayToJSON(value?: GetVaultMarketRiskReportResponseLvarOneDay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'p95': GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON(value.p95),
    'p99': GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON(value.p99),
  };
}

