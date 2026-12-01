export interface GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
	availableCents: number;
	venueLentAtOpenCents: number;
	coverageOfVenueBps?: number | null;
	coverageOfYoursBps?: number | null;
}
export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSON(json: any): GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
	return GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
	if (json == null) return json;
	return {
		'availableCents': json['availableCents'],
		'venueLentAtOpenCents': json['venueLentAtOpenCents'],
		'coverageOfVenueBps': json['coverageOfVenueBps'] ?? undefined,
		'coverageOfYoursBps': json['coverageOfYoursBps'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceToJSON(value?: GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance | null): any {
	if (value == null) return value;
	return {
		'availableCents': value.availableCents,
		'venueLentAtOpenCents': value.venueLentAtOpenCents,
		'coverageOfVenueBps': value.coverageOfVenueBps,
		'coverageOfYoursBps': value.coverageOfYoursBps,
	};
}
