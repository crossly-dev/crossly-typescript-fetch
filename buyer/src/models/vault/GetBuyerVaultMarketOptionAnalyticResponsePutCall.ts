import { GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals, GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON, GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsToJSON } from './GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponsePutCall {
	volume30d?: number | null;
	openInterest?: number | null;
	totals: GetBuyerVaultMarketOptionAnalyticResponsePutCallTotals;
}
export function GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponsePutCall {
	return GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponsePutCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponsePutCall {
	if (json == null) return json;
	return {
		'volume30d': json['volume30d'] ?? undefined,
		'openInterest': json['openInterest'] ?? undefined,
		'totals': GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsFromJSON(json['totals']),
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponsePutCallToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponsePutCall | null): any {
	if (value == null) return value;
	return {
		'volume30d': value.volume30d,
		'openInterest': value.openInterest,
		'totals': GetBuyerVaultMarketOptionAnalyticResponsePutCallTotalsToJSON(value.totals),
	};
}
