export interface ListBuyerVideoRequestsItem {
	id: string;
	slug: string;
	title: string;
	imageUrl: string;
	note?: string | null;
	status: string;
	videoUrl?: string | null;
	sellerNote?: string | null;
	answeredAt?: string | null;
	createdAt: string;
}
export function ListBuyerVideoRequestsItemFromJSON(json: any): ListBuyerVideoRequestsItem {
	return ListBuyerVideoRequestsItemFromJSONTyped(json, false);
}
export function ListBuyerVideoRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVideoRequestsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'imageUrl': json['imageUrl'],
		'note': json['note'] ?? undefined,
		'status': json['status'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'answeredAt': json['answeredAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListBuyerVideoRequestsItemToJSON(value?: ListBuyerVideoRequestsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'note': value.note,
		'status': value.status,
		'videoUrl': value.videoUrl,
		'sellerNote': value.sellerNote,
		'answeredAt': value.answeredAt,
		'createdAt': value.createdAt,
	};
}
