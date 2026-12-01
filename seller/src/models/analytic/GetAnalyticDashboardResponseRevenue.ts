import { GetAnalyticOfferResponseDataKpisOffersDelta, GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON, GetAnalyticOfferResponseDataKpisOffersDeltaToJSON } from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';
export interface GetAnalyticDashboardResponseRevenue {
	current: number;
	previous: number;
	pctChange?: number | null;
	delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}
export function GetAnalyticDashboardResponseRevenueFromJSON(json: any): GetAnalyticDashboardResponseRevenue {
	return GetAnalyticDashboardResponseRevenueFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseRevenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseRevenue {
	if (json == null) return json;
	return {
		'current': json['current'],
		'previous': json['previous'],
		'pctChange': json['pctChange'] ?? undefined,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
	};
}
export function GetAnalyticDashboardResponseRevenueToJSON(value?: GetAnalyticDashboardResponseRevenue | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'previous': value.previous,
		'pctChange': value.pctChange,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
	};
}
