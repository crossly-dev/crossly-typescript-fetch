export interface GetVaultMarketRiskReportResponseCounterparty {
	note: string;
	loans: any | null;
	byState: any | null;
	collateralCoverageBps?: any | null;
	insurance: any | null;
	lentValueCents?: number;
	collateralCents?: number;
}
export function GetVaultMarketRiskReportResponseCounterpartyFromJSON(json: any): GetVaultMarketRiskReportResponseCounterparty {
	return GetVaultMarketRiskReportResponseCounterpartyFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseCounterpartyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseCounterparty {
	if (json == null) return json;
	return {
		'note': json['note'],
		'loans': json['loans'],
		'byState': json['byState'],
		'collateralCoverageBps': json['collateralCoverageBps'] ?? undefined,
		'insurance': json['insurance'],
		'lentValueCents': json['lentValueCents'] ?? undefined,
		'collateralCents': json['collateralCents'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseCounterpartyToJSON(value?: GetVaultMarketRiskReportResponseCounterparty | null): any {
	if (value == null) return value;
	return {
		'note': value.note,
		'loans': value.loans,
		'byState': value.byState,
		'collateralCoverageBps': value.collateralCoverageBps,
		'insurance': value.insurance,
		'lentValueCents': value.lentValueCents,
		'collateralCents': value.collateralCents,
	};
}
