export interface ListBuyerTryOnsItem {
	id: string;
	listingId: string;
	resultUrl?: string | null;
	status: string;
	createdAt: string;
	listingTitle?: string | null;
}
export function ListBuyerTryOnsItemFromJSON(json: any): ListBuyerTryOnsItem {
	return ListBuyerTryOnsItemFromJSONTyped(json, false);
}
export function ListBuyerTryOnsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTryOnsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'listingId': json['listingId'],
		'resultUrl': json['resultUrl'] ?? undefined,
		'status': json['status'],
		'createdAt': json['createdAt'],
		'listingTitle': json['listingTitle'] ?? undefined,
	};
}
export function ListBuyerTryOnsItemToJSON(value?: ListBuyerTryOnsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'listingId': value.listingId,
		'resultUrl': value.resultUrl,
		'status': value.status,
		'createdAt': value.createdAt,
		'listingTitle': value.listingTitle,
	};
}
