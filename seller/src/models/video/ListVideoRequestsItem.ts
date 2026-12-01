export interface ListVideoRequestsItem {
	id: string;
	slug: string;
	title: string;
	imageUrl: string;
	buyerName: string;
	note?: string | null;
	status: string;
	videoUrl?: string | null;
	sellerNote?: string | null;
	answeredAt?: string | null;
	createdAt: string;
}
export function ListVideoRequestsItemFromJSON(json: any): ListVideoRequestsItem {
	return ListVideoRequestsItemFromJSONTyped(json, false);
}
export function ListVideoRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVideoRequestsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'],
		'imageUrl': json['imageUrl'],
		'buyerName': json['buyerName'],
		'note': json['note'] ?? undefined,
		'status': json['status'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'answeredAt': json['answeredAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVideoRequestsItemToJSON(value?: ListVideoRequestsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'buyerName': value.buyerName,
		'note': value.note,
		'status': value.status,
		'videoUrl': value.videoUrl,
		'sellerNote': value.sellerNote,
		'answeredAt': value.answeredAt,
		'createdAt': value.createdAt,
	};
}
