import { GetVaultMarketPortfolioHistoryResponseNow, GetVaultMarketPortfolioHistoryResponseNowFromJSON, GetVaultMarketPortfolioHistoryResponseNowToJSON } from './GetVaultMarketPortfolioHistoryResponseNow.ts';
import { GetVaultMarketPortfolioHistoryResponseSeries, GetVaultMarketPortfolioHistoryResponseSeriesFromJSON, GetVaultMarketPortfolioHistoryResponseSeriesToJSON } from './GetVaultMarketPortfolioHistoryResponseSeries.ts';
import { GetVaultMarketPortfolioHistoryResponseToday, GetVaultMarketPortfolioHistoryResponseTodayFromJSON, GetVaultMarketPortfolioHistoryResponseTodayToJSON } from './GetVaultMarketPortfolioHistoryResponseToday.ts';
export interface GetVaultMarketPortfolioHistoryResponse {
	series: Array<GetVaultMarketPortfolioHistoryResponseSeries>;
	now: GetVaultMarketPortfolioHistoryResponseNow;
	today: GetVaultMarketPortfolioHistoryResponseToday;
}
export function GetVaultMarketPortfolioHistoryResponseFromJSON(json: any): GetVaultMarketPortfolioHistoryResponse {
	return GetVaultMarketPortfolioHistoryResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPortfolioHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponse {
	if (json == null) return json;
	return {
		'series': ((json['series'] as Array<any>).map(GetVaultMarketPortfolioHistoryResponseSeriesFromJSON)),
		'now': GetVaultMarketPortfolioHistoryResponseNowFromJSON(json['now']),
		'today': GetVaultMarketPortfolioHistoryResponseTodayFromJSON(json['today']),
	};
}
export function GetVaultMarketPortfolioHistoryResponseToJSON(value?: GetVaultMarketPortfolioHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'series': ((value.series as Array<any>).map(GetVaultMarketPortfolioHistoryResponseSeriesToJSON)),
		'now': GetVaultMarketPortfolioHistoryResponseNowToJSON(value.now),
		'today': GetVaultMarketPortfolioHistoryResponseTodayToJSON(value.today),
	};
}
