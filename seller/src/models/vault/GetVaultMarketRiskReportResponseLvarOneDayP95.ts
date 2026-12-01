export interface GetVaultMarketRiskReportResponseLvarOneDayP95 {
	/** Null below the data threshold: show INST_NOT_ENOUGH, no number. */
	cents?: number | null;
	/** An order-statistic 95% band on the quantile (null with the figure). */
	band?: Array<number> | null;
	n: number;
	label: string;
	notes: Array<string>;
	addOnCents?: number | null;
}
export function GetVaultMarketRiskReportResponseLvarOneDayP95FromJSON(json: any): GetVaultMarketRiskReportResponseLvarOneDayP95 {
	return GetVaultMarketRiskReportResponseLvarOneDayP95FromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseLvarOneDayP95FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseLvarOneDayP95 {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'band': json['band'] ?? undefined,
		'n': json['n'],
		'label': json['label'],
		'notes': json['notes'],
		'addOnCents': json['addOnCents'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseLvarOneDayP95ToJSON(value?: GetVaultMarketRiskReportResponseLvarOneDayP95 | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'band': value.band,
		'n': value.n,
		'label': value.label,
		'notes': value.notes,
		'addOnCents': value.addOnCents,
	};
}
