export interface GetVaultMarketRiskReportResponseConcentrationByGrader {
	key: string;
	valueCents: number;
	shareBps: number;
}
export function GetVaultMarketRiskReportResponseConcentrationByGraderFromJSON(json: any): GetVaultMarketRiskReportResponseConcentrationByGrader {
	return GetVaultMarketRiskReportResponseConcentrationByGraderFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseConcentrationByGraderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseConcentrationByGrader {
	if (json == null) return json;
	return {
		'key': json['key'],
		'valueCents': json['valueCents'],
		'shareBps': json['shareBps'],
	};
}
export function GetVaultMarketRiskReportResponseConcentrationByGraderToJSON(value?: GetVaultMarketRiskReportResponseConcentrationByGrader | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'valueCents': value.valueCents,
		'shareBps': value.shareBps,
	};
}
