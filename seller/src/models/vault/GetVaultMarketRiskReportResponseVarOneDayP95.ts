export interface GetVaultMarketRiskReportResponseVarOneDayP95 {
	/** Null below the data threshold: show INST_NOT_ENOUGH, no number. */
	cents?: number | null;
	/** An order-statistic 95% band on the quantile (null with the figure). */
	band?: Array<number> | null;
	n: number;
	label: string;
	notes: Array<string>;
}
export function GetVaultMarketRiskReportResponseVarOneDayP95FromJSON(json: any): GetVaultMarketRiskReportResponseVarOneDayP95 {
	return GetVaultMarketRiskReportResponseVarOneDayP95FromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseVarOneDayP95FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseVarOneDayP95 {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'band': json['band'] ?? undefined,
		'n': json['n'],
		'label': json['label'],
		'notes': json['notes'],
	};
}
export function GetVaultMarketRiskReportResponseVarOneDayP95ToJSON(value?: GetVaultMarketRiskReportResponseVarOneDayP95 | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'band': value.band,
		'n': value.n,
		'label': value.label,
		'notes': value.notes,
	};
}
