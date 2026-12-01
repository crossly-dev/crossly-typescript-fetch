import { GetVaultMarketRiskReportResponseLvarOneDayP95, GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON, GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON } from './GetVaultMarketRiskReportResponseLvarOneDayP95.ts';
export interface GetVaultMarketRiskReportResponseLvarOneDay {
	p95: GetVaultMarketRiskReportResponseLvarOneDayP95;
	p99: GetVaultMarketRiskReportResponseLvarOneDayP95;
}
export function GetVaultMarketRiskReportResponseLvarOneDayFromJSON(json: any): GetVaultMarketRiskReportResponseLvarOneDay {
	return GetVaultMarketRiskReportResponseLvarOneDayFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseLvarOneDayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseLvarOneDay {
	if (json == null) return json;
	return {
		'p95': GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON(json['p95']),
		'p99': GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON(json['p99']),
	};
}
export function GetVaultMarketRiskReportResponseLvarOneDayToJSON(value?: GetVaultMarketRiskReportResponseLvarOneDay | null): any {
	if (value == null) return value;
	return {
		'p95': GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON(value.p95),
		'p99': GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON(value.p99),
	};
}
