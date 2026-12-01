export interface GetGroupBuyResponseDataProgress {
	minQty: number;
	priceCents: number;
	reached: boolean;
	remaining: number;
	pct: number;
}
export function GetGroupBuyResponseDataProgressFromJSON(json: any): GetGroupBuyResponseDataProgress {
	return GetGroupBuyResponseDataProgressFromJSONTyped(json, false);
}
export function GetGroupBuyResponseDataProgressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataProgress {
	if (json == null) return json;
	return {
		'minQty': json['minQty'],
		'priceCents': json['priceCents'],
		'reached': json['reached'],
		'remaining': json['remaining'],
		'pct': json['pct'],
	};
}
export function GetGroupBuyResponseDataProgressToJSON(value?: GetGroupBuyResponseDataProgress | null): any {
	if (value == null) return value;
	return {
		'minQty': value.minQty,
		'priceCents': value.priceCents,
		'reached': value.reached,
		'remaining': value.remaining,
		'pct': value.pct,
	};
}
