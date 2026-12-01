export interface GetBuyerVaultMarketShareBasketResponseMembers {
	seriesId: string;
	code?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	status?: string | null;
	weightBps: number;
	liveWeightBps: number;
	priceCents?: number | null;
	myShares: number;
}
export function GetBuyerVaultMarketShareBasketResponseMembersFromJSON(json: any): GetBuyerVaultMarketShareBasketResponseMembers {
	return GetBuyerVaultMarketShareBasketResponseMembersFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareBasketResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponseMembers {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'code': json['code'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'status': json['status'] ?? undefined,
		'weightBps': json['weightBps'],
		'liveWeightBps': json['liveWeightBps'],
		'priceCents': json['priceCents'] ?? undefined,
		'myShares': json['myShares'],
	};
}
export function GetBuyerVaultMarketShareBasketResponseMembersToJSON(value?: GetBuyerVaultMarketShareBasketResponseMembers | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'code': value.code,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'status': value.status,
		'weightBps': value.weightBps,
		'liveWeightBps': value.liveWeightBps,
		'priceCents': value.priceCents,
		'myShares': value.myShares,
	};
}
