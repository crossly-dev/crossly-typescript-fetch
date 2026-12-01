export interface GetVaultMarketRiskReportResponseConcentrationPerKey {
	bookKey: string;
	valueCents: number;
	shareBps: number;
	units: number;
	shareOfVaultStockBps?: number | null;
	/** Units held over the key's average daily volume, in bps (10,000 = a full day of volume). */
	shareOfAdvBps?: number | null;
	daysToLiquidate?: number | null;
}
export function GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSON(json: any): GetVaultMarketRiskReportResponseConcentrationPerKey {
	return GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseConcentrationPerKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseConcentrationPerKey {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'valueCents': json['valueCents'],
		'shareBps': json['shareBps'],
		'units': json['units'],
		'shareOfVaultStockBps': json['shareOfVaultStockBps'] ?? undefined,
		'shareOfAdvBps': json['shareOfAdvBps'] ?? undefined,
		'daysToLiquidate': json['daysToLiquidate'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseConcentrationPerKeyToJSON(value?: GetVaultMarketRiskReportResponseConcentrationPerKey | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'valueCents': value.valueCents,
		'shareBps': value.shareBps,
		'units': value.units,
		'shareOfVaultStockBps': value.shareOfVaultStockBps,
		'shareOfAdvBps': value.shareOfAdvBps,
		'daysToLiquidate': value.daysToLiquidate,
	};
}
