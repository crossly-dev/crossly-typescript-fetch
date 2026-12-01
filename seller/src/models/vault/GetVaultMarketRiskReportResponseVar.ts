import { GetVaultMarketRiskReportResponseVarOneDay, GetVaultMarketRiskReportResponseVarOneDayFromJSON, GetVaultMarketRiskReportResponseVarOneDayToJSON } from './GetVaultMarketRiskReportResponseVarOneDay.ts';
import { GetVaultMarketRiskReportResponseVarProxied, GetVaultMarketRiskReportResponseVarProxiedFromJSON, GetVaultMarketRiskReportResponseVarProxiedToJSON } from './GetVaultMarketRiskReportResponseVarProxied.ts';
import { GetVaultMarketRiskReportResponseVarUncovered, GetVaultMarketRiskReportResponseVarUncoveredFromJSON, GetVaultMarketRiskReportResponseVarUncoveredToJSON } from './GetVaultMarketRiskReportResponseVarUncovered.ts';
export interface GetVaultMarketRiskReportResponseVar {
	label: string;
	method: string;
	days: number;
	coverageBps: number;
	oneDay: GetVaultMarketRiskReportResponseVarOneDay;
	tenDay: GetVaultMarketRiskReportResponseVarOneDay;
	proxied: Array<GetVaultMarketRiskReportResponseVarProxied>;
	uncovered: Array<GetVaultMarketRiskReportResponseVarUncovered>;
	proxyNote?: string | null;
}
export function GetVaultMarketRiskReportResponseVarFromJSON(json: any): GetVaultMarketRiskReportResponseVar {
	return GetVaultMarketRiskReportResponseVarFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseVarFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVar {
	if (json == null) return json;
	return {
		'label': json['label'],
		'method': json['method'],
		'days': json['days'],
		'coverageBps': json['coverageBps'],
		'oneDay': GetVaultMarketRiskReportResponseVarOneDayFromJSON(json['oneDay']),
		'tenDay': GetVaultMarketRiskReportResponseVarOneDayFromJSON(json['tenDay']),
		'proxied': ((json['proxied'] as Array<any>).map(GetVaultMarketRiskReportResponseVarProxiedFromJSON)),
		'uncovered': ((json['uncovered'] as Array<any>).map(GetVaultMarketRiskReportResponseVarUncoveredFromJSON)),
		'proxyNote': json['proxyNote'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseVarToJSON(value?: GetVaultMarketRiskReportResponseVar | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'method': value.method,
		'days': value.days,
		'coverageBps': value.coverageBps,
		'oneDay': GetVaultMarketRiskReportResponseVarOneDayToJSON(value.oneDay),
		'tenDay': GetVaultMarketRiskReportResponseVarOneDayToJSON(value.tenDay),
		'proxied': ((value.proxied as Array<any>).map(GetVaultMarketRiskReportResponseVarProxiedToJSON)),
		'uncovered': ((value.uncovered as Array<any>).map(GetVaultMarketRiskReportResponseVarUncoveredToJSON)),
		'proxyNote': value.proxyNote,
	};
}
