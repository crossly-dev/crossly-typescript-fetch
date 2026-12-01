import { GetVaultMarketCompareResponseSeries, GetVaultMarketCompareResponseSeriesFromJSON, GetVaultMarketCompareResponseSeriesToJSON } from './GetVaultMarketCompareResponseSeries.ts';
export interface GetVaultMarketCompareResponse {
	days: Array<string>;
	series: Array<GetVaultMarketCompareResponseSeries>;
}
export function GetVaultMarketCompareResponseFromJSON(json: any): GetVaultMarketCompareResponse {
	return GetVaultMarketCompareResponseFromJSONTyped(json, false);
}
export function GetVaultMarketCompareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCompareResponse {
	if (json == null) return json;
	return {
		'days': json['days'],
		'series': ((json['series'] as Array<any>).map(GetVaultMarketCompareResponseSeriesFromJSON)),
	};
}
export function GetVaultMarketCompareResponseToJSON(value?: GetVaultMarketCompareResponse | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'series': ((value.series as Array<any>).map(GetVaultMarketCompareResponseSeriesToJSON)),
	};
}
