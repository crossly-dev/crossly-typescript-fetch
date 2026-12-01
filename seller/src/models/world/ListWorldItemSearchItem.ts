export interface ListWorldItemSearchItem {
	roomSlug: string;
	roomName: string;
	itemId: string;
	title: string;
	listingSlug: string;
	priceCents: number;
	imageUrl?: string | null;
}
export function ListWorldItemSearchItemFromJSON(json: any): ListWorldItemSearchItem {
	return ListWorldItemSearchItemFromJSONTyped(json, false);
}
export function ListWorldItemSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldItemSearchItem {
	if (json == null) return json;
	return {
		'roomSlug': json['roomSlug'],
		'roomName': json['roomName'],
		'itemId': json['itemId'],
		'title': json['title'],
		'listingSlug': json['listingSlug'],
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListWorldItemSearchItemToJSON(value?: ListWorldItemSearchItem | null): any {
	if (value == null) return value;
	return {
		'roomSlug': value.roomSlug,
		'roomName': value.roomName,
		'itemId': value.itemId,
		'title': value.title,
		'listingSlug': value.listingSlug,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
	};
}
