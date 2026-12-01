export interface GetBuyerGroupBuyShareLinkResponseDataNext {
	qtyNeeded: number;
	priceCents: number;
}
export function GetBuyerGroupBuyShareLinkResponseDataNextFromJSON(json: any): GetBuyerGroupBuyShareLinkResponseDataNext {
	return GetBuyerGroupBuyShareLinkResponseDataNextFromJSONTyped(json, false);
}
export function GetBuyerGroupBuyShareLinkResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponseDataNext {
	if (json == null) return json;
	return {
		'qtyNeeded': json['qtyNeeded'],
		'priceCents': json['priceCents'],
	};
}
export function GetBuyerGroupBuyShareLinkResponseDataNextToJSON(value?: GetBuyerGroupBuyShareLinkResponseDataNext | null): any {
	if (value == null) return value;
	return {
		'qtyNeeded': value.qtyNeeded,
		'priceCents': value.priceCents,
	};
}
