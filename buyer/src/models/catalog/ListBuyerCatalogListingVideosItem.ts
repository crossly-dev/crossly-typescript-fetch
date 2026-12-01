export interface ListBuyerCatalogListingVideosItem {
	id: string;
	videoUrl: string;
	question?: string | null;
	sellerNote?: string | null;
	answeredAt: string;
}
export function ListBuyerCatalogListingVideosItemFromJSON(json: any): ListBuyerCatalogListingVideosItem {
	return ListBuyerCatalogListingVideosItemFromJSONTyped(json, false);
}
export function ListBuyerCatalogListingVideosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogListingVideosItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'videoUrl': json['videoUrl'],
		'question': json['question'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'answeredAt': json['answeredAt'],
	};
}
export function ListBuyerCatalogListingVideosItemToJSON(value?: ListBuyerCatalogListingVideosItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'videoUrl': value.videoUrl,
		'question': value.question,
		'sellerNote': value.sellerNote,
		'answeredAt': value.answeredAt,
	};
}
