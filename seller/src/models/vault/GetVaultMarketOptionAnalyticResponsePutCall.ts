import { GetVaultMarketOptionAnalyticResponsePutCallTotals, GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON, GetVaultMarketOptionAnalyticResponsePutCallTotalsToJSON } from './GetVaultMarketOptionAnalyticResponsePutCallTotals.ts';
export interface GetVaultMarketOptionAnalyticResponsePutCall {
	volume30d?: number | null;
	openInterest?: number | null;
	totals: GetVaultMarketOptionAnalyticResponsePutCallTotals;
}
export function GetVaultMarketOptionAnalyticResponsePutCallFromJSON(json: any): GetVaultMarketOptionAnalyticResponsePutCall {
	return GetVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponsePutCall {
	if (json == null) return json;
	return {
		'volume30d': json['volume30d'] ?? undefined,
		'openInterest': json['openInterest'] ?? undefined,
		'totals': GetVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json['totals']),
	};
}
export function GetVaultMarketOptionAnalyticResponsePutCallToJSON(value?: GetVaultMarketOptionAnalyticResponsePutCall | null): any {
	if (value == null) return value;
	return {
		'volume30d': value.volume30d,
		'openInterest': value.openInterest,
		'totals': GetVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value.totals),
	};
}
