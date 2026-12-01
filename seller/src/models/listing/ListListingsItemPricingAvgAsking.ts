export interface ListListingsItemPricingAvgAsking {
	amount: string;
	currency: string;
	/** Samples behind the average: marketplace rows (asking) or units sold (sale). */
	count: number;
}
export function ListListingsItemPricingAvgAskingFromJSON(json: any): ListListingsItemPricingAvgAsking {
	return ListListingsItemPricingAvgAskingFromJSONTyped(json, false);
}
export function ListListingsItemPricingAvgAskingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingsItemPricingAvgAsking {
	if (json == null) return json;
	return {
		'amount': json['amount'],
		'currency': json['currency'],
		'count': json['count'],
	};
}
export function ListListingsItemPricingAvgAskingToJSON(value?: ListListingsItemPricingAvgAsking | null): any {
	if (value == null) return value;
	return {
		'amount': value.amount,
		'currency': value.currency,
		'count': value.count,
	};
}
