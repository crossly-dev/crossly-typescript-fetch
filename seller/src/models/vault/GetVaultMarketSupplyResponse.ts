import { GetVaultMarketSupplyResponseChange, GetVaultMarketSupplyResponseChangeFromJSON, GetVaultMarketSupplyResponseChangeToJSON } from './GetVaultMarketSupplyResponseChange.ts';
import { GetVaultMarketSupplyResponseNow, GetVaultMarketSupplyResponseNowFromJSON, GetVaultMarketSupplyResponseNowToJSON } from './GetVaultMarketSupplyResponseNow.ts';
import { GetVaultMarketSupplyResponseSeries, GetVaultMarketSupplyResponseSeriesFromJSON, GetVaultMarketSupplyResponseSeriesToJSON } from './GetVaultMarketSupplyResponseSeries.ts';
export interface GetVaultMarketSupplyResponse {
	bookKey: string;
	authenticatedUnitsLabel: string;
	now: GetVaultMarketSupplyResponseNow;
	series: Array<GetVaultMarketSupplyResponseSeries>;
	change: GetVaultMarketSupplyResponseChange;
}
export function GetVaultMarketSupplyResponseFromJSON(json: any): GetVaultMarketSupplyResponse {
	return GetVaultMarketSupplyResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'authenticatedUnitsLabel': json['authenticatedUnitsLabel'],
		'now': GetVaultMarketSupplyResponseNowFromJSON(json['now']),
		'series': ((json['series'] as Array<any>).map(GetVaultMarketSupplyResponseSeriesFromJSON)),
		'change': GetVaultMarketSupplyResponseChangeFromJSON(json['change']),
	};
}
export function GetVaultMarketSupplyResponseToJSON(value?: GetVaultMarketSupplyResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'authenticatedUnitsLabel': value.authenticatedUnitsLabel,
		'now': GetVaultMarketSupplyResponseNowToJSON(value.now),
		'series': ((value.series as Array<any>).map(GetVaultMarketSupplyResponseSeriesToJSON)),
		'change': GetVaultMarketSupplyResponseChangeToJSON(value.change),
	};
}
