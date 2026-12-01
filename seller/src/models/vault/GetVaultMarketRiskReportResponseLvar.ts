import { GetVaultMarketRiskReportResponseLvarOneDay, GetVaultMarketRiskReportResponseLvarOneDayFromJSON, GetVaultMarketRiskReportResponseLvarOneDayToJSON } from './GetVaultMarketRiskReportResponseLvarOneDay.ts';
export interface GetVaultMarketRiskReportResponseLvar {
	label: string;
	method: string;
	oneDay: GetVaultMarketRiskReportResponseLvarOneDay;
}
export function GetVaultMarketRiskReportResponseLvarFromJSON(json: any): GetVaultMarketRiskReportResponseLvar {
	return GetVaultMarketRiskReportResponseLvarFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseLvarFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseLvar {
	if (json == null) return json;
	return {
		'label': json['label'],
		'method': json['method'],
		'oneDay': GetVaultMarketRiskReportResponseLvarOneDayFromJSON(json['oneDay']),
	};
}
export function GetVaultMarketRiskReportResponseLvarToJSON(value?: GetVaultMarketRiskReportResponseLvar | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'method': value.method,
		'oneDay': GetVaultMarketRiskReportResponseLvarOneDayToJSON(value.oneDay),
	};
}
