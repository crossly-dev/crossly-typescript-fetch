export interface GetVaultMarketRiskReportResponseStressCbxDown50 {
	cbxCollateralCents: number;
	afterCents: number;
	marginCalls: Array<{ [key: string]: any; }>;
}
export function GetVaultMarketRiskReportResponseStressCbxDown50FromJSON(json: any): GetVaultMarketRiskReportResponseStressCbxDown50 {
	return GetVaultMarketRiskReportResponseStressCbxDown50FromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseStressCbxDown50FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStressCbxDown50 {
	if (json == null) return json;
	return {
		'cbxCollateralCents': json['cbxCollateralCents'],
		'afterCents': json['afterCents'],
		'marginCalls': json['marginCalls'],
	};
}
export function GetVaultMarketRiskReportResponseStressCbxDown50ToJSON(value?: GetVaultMarketRiskReportResponseStressCbxDown50 | null): any {
	if (value == null) return value;
	return {
		'cbxCollateralCents': value.cbxCollateralCents,
		'afterCents': value.afterCents,
		'marginCalls': value.marginCalls,
	};
}
