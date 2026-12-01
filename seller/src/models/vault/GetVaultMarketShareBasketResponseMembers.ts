export interface GetVaultMarketShareBasketResponseMembers {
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
export function GetVaultMarketShareBasketResponseMembersFromJSON(json: any): GetVaultMarketShareBasketResponseMembers {
	return GetVaultMarketShareBasketResponseMembersFromJSONTyped(json, false);
}
export function GetVaultMarketShareBasketResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareBasketResponseMembers {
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
export function GetVaultMarketShareBasketResponseMembersToJSON(value?: GetVaultMarketShareBasketResponseMembers | null): any {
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
