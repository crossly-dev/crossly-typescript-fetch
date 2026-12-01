export interface GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
	category: string;
	index?: string | null;
	drawdownBps: number;
	peakDay?: string | null;
	troughDay?: string | null;
	days: number;
	pnlCents?: number | null;
}
export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSON(json: any): GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
	return GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
	if (json == null) return json;
	return {
		'category': json['category'],
		'index': json['index'] ?? undefined,
		'drawdownBps': json['drawdownBps'],
		'peakDay': json['peakDay'] ?? undefined,
		'troughDay': json['troughDay'] ?? undefined,
		'days': json['days'],
		'pnlCents': json['pnlCents'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownToJSON(value?: GetVaultMarketRiskReportResponseStressHistoricalDrawdown | null): any {
	if (value == null) return value;
	return {
		'category': value.category,
		'index': value.index,
		'drawdownBps': value.drawdownBps,
		'peakDay': value.peakDay,
		'troughDay': value.troughDay,
		'days': value.days,
		'pnlCents': value.pnlCents,
	};
}
