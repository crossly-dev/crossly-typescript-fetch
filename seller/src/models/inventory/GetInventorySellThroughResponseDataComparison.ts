import { GetAnalyticOfferResponseDataKpisOffersDelta, GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON, GetAnalyticOfferResponseDataKpisOffersDeltaToJSON } from '../analytic/GetAnalyticOfferResponseDataKpisOffersDelta.ts';
export interface GetInventorySellThroughResponseDataComparison {
	/** Always null: a relative change of a rate is not reported. Read `pp`. */
	pctChange: any | null;
	/** Percentage points, null when not comparable. */
	pp?: number | null;
	comparable: boolean;
	reason?: string | null;
	delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}
export function GetInventorySellThroughResponseDataComparisonFromJSON(json: any): GetInventorySellThroughResponseDataComparison {
	return GetInventorySellThroughResponseDataComparisonFromJSONTyped(json, false);
}
export function GetInventorySellThroughResponseDataComparisonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponseDataComparison {
	if (json == null) return json;
	return {
		'pctChange': json['pctChange'],
		'pp': json['pp'] ?? undefined,
		'comparable': json['comparable'],
		'reason': json['reason'] ?? undefined,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
	};
}
export function GetInventorySellThroughResponseDataComparisonToJSON(value?: GetInventorySellThroughResponseDataComparison | null): any {
	if (value == null) return value;
	return {
		'pctChange': value.pctChange,
		'pp': value.pp,
		'comparable': value.comparable,
		'reason': value.reason,
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
	};
}
