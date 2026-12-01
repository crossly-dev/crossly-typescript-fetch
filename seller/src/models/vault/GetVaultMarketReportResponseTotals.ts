export interface GetVaultMarketReportResponseTotals {
	tradedMarkets: number;
	reliableMarkets: number;
	trades: number;
	loansOpened: number;
}
export function GetVaultMarketReportResponseTotalsFromJSON(json: any): GetVaultMarketReportResponseTotals {
	return GetVaultMarketReportResponseTotalsFromJSONTyped(json, false);
}
export function GetVaultMarketReportResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseTotals {
	if (json == null) return json;
	return {
		'tradedMarkets': json['tradedMarkets'],
		'reliableMarkets': json['reliableMarkets'],
		'trades': json['trades'],
		'loansOpened': json['loansOpened'],
	};
}
export function GetVaultMarketReportResponseTotalsToJSON(value?: GetVaultMarketReportResponseTotals | null): any {
	if (value == null) return value;
	return {
		'tradedMarkets': value.tradedMarkets,
		'reliableMarkets': value.reliableMarkets,
		'trades': value.trades,
		'loansOpened': value.loansOpened,
	};
}
