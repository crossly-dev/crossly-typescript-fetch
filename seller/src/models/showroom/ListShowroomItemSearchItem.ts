import { ListShowroomItemSearchItemBadgesItem, ListShowroomItemSearchItemBadgesItemFromJSON, ListShowroomItemSearchItemBadgesItemToJSON } from './ListShowroomItemSearchItemBadgesItem.ts';
export interface ListShowroomItemSearchItem {
	id: string;
	title: string;
	imageUrl?: string | null;
	sku?: string | null;
	priceCents?: number | null;
	listingId?: string | null;
	badges: Array<ListShowroomItemSearchItemBadgesItem>;
}
export function ListShowroomItemSearchItemFromJSON(json: any): ListShowroomItemSearchItem {
	return ListShowroomItemSearchItemFromJSONTyped(json, false);
}
export function ListShowroomItemSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomItemSearchItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'badges': ((json['badges'] as Array<any>).map(ListShowroomItemSearchItemBadgesItemFromJSON)),
	};
}
export function ListShowroomItemSearchItemToJSON(value?: ListShowroomItemSearchItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'sku': value.sku,
		'priceCents': value.priceCents,
		'listingId': value.listingId,
		'badges': ((value.badges as Array<any>).map(ListShowroomItemSearchItemBadgesItemToJSON)),
	};
}
