export interface GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
	symbol: string;
	kind?: string | null;
	why: string;
}
export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
	return GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmNotInScenario {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'kind': json['kind'] ?? undefined,
		'why': json['why'],
	};
}
export function GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmNotInScenario | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'kind': value.kind,
		'why': value.why,
	};
}
