export interface GetBuyerVaultMarketHistoryResponseSeries {
	day: string;
	totalCents: number;
	vaultCents: number;
	onLoanCents: number;
	positionsCents: number;
	units: number;
}
export function GetBuyerVaultMarketHistoryResponseSeriesFromJSON(json: any): GetBuyerVaultMarketHistoryResponseSeries {
	return GetBuyerVaultMarketHistoryResponseSeriesFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketHistoryResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponseSeries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'totalCents': json['totalCents'],
		'vaultCents': json['vaultCents'],
		'onLoanCents': json['onLoanCents'],
		'positionsCents': json['positionsCents'],
		'units': json['units'],
	};
}
export function GetBuyerVaultMarketHistoryResponseSeriesToJSON(value?: GetBuyerVaultMarketHistoryResponseSeries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'totalCents': value.totalCents,
		'vaultCents': value.vaultCents,
		'onLoanCents': value.onLoanCents,
		'positionsCents': value.positionsCents,
		'units': value.units,
	};
}
