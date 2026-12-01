export interface GetCreatorCollectionResponseDataDashboardRecent {
	tokenId?: string | null;
	priceWei?: string | null;
	marketplace: string;
	at: string;
	txHash?: string | null;
}
export function GetCreatorCollectionResponseDataDashboardRecentFromJSON(json: any): GetCreatorCollectionResponseDataDashboardRecent {
	return GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardRecent {
	if (json == null) return json;
	return {
		'tokenId': json['tokenId'] ?? undefined,
		'priceWei': json['priceWei'] ?? undefined,
		'marketplace': json['marketplace'],
		'at': json['at'],
		'txHash': json['txHash'] ?? undefined,
	};
}
export function GetCreatorCollectionResponseDataDashboardRecentToJSON(value?: GetCreatorCollectionResponseDataDashboardRecent | null): any {
	if (value == null) return value;
	return {
		'tokenId': value.tokenId,
		'priceWei': value.priceWei,
		'marketplace': value.marketplace,
		'at': value.at,
		'txHash': value.txHash,
	};
}
