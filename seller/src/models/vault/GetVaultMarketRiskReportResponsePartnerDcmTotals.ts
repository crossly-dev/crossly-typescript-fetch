export interface GetVaultMarketRiskReportResponsePartnerDcmTotals {
	grossNotionalCents: number;
	netNotionalCents: number;
	marginCents: number;
	unrealizedPnlCents: number;
}
export function GetVaultMarketRiskReportResponsePartnerDcmTotalsFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmTotals {
	return GetVaultMarketRiskReportResponsePartnerDcmTotalsFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponsePartnerDcmTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmTotals {
	if (json == null) return json;
	return {
		'grossNotionalCents': json['grossNotionalCents'],
		'netNotionalCents': json['netNotionalCents'],
		'marginCents': json['marginCents'],
		'unrealizedPnlCents': json['unrealizedPnlCents'],
	};
}
export function GetVaultMarketRiskReportResponsePartnerDcmTotalsToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmTotals | null): any {
	if (value == null) return value;
	return {
		'grossNotionalCents': value.grossNotionalCents,
		'netNotionalCents': value.netNotionalCents,
		'marginCents': value.marginCents,
		'unrealizedPnlCents': value.unrealizedPnlCents,
	};
}
