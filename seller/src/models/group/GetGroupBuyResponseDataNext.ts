export interface GetGroupBuyResponseDataNext {
	qtyNeeded: number;
	priceCents: number;
}
export function GetGroupBuyResponseDataNextFromJSON(json: any): GetGroupBuyResponseDataNext {
	return GetGroupBuyResponseDataNextFromJSONTyped(json, false);
}
export function GetGroupBuyResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataNext {
	if (json == null) return json;
	return {
		'qtyNeeded': json['qtyNeeded'],
		'priceCents': json['priceCents'],
	};
}
export function GetGroupBuyResponseDataNextToJSON(value?: GetGroupBuyResponseDataNext | null): any {
	if (value == null) return value;
	return {
		'qtyNeeded': value.qtyNeeded,
		'priceCents': value.priceCents,
	};
}
