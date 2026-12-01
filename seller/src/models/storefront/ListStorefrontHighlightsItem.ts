import { ListStorefrontHighlightsItemItems, ListStorefrontHighlightsItemItemsFromJSON, ListStorefrontHighlightsItemItemsToJSON } from './ListStorefrontHighlightsItemItems.ts';
export interface ListStorefrontHighlightsItem {
	items: Array<ListStorefrontHighlightsItemItems>;
	id: string;
	storefrontId: string;
	title: string;
	/** Custom cover, else the first item's media. */
	coverUrl?: string | null;
	position: number;
}
export function ListStorefrontHighlightsItemFromJSON(json: any): ListStorefrontHighlightsItem {
	return ListStorefrontHighlightsItemFromJSONTyped(json, false);
}
export function ListStorefrontHighlightsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItem {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(ListStorefrontHighlightsItemItemsFromJSON)),
		'id': json['id'],
		'storefrontId': json['storefrontId'],
		'title': json['title'],
		'coverUrl': json['coverUrl'] ?? undefined,
		'position': json['position'],
	};
}
export function ListStorefrontHighlightsItemToJSON(value?: ListStorefrontHighlightsItem | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(ListStorefrontHighlightsItemItemsToJSON)),
		'id': value.id,
		'storefrontId': value.storefrontId,
		'title': value.title,
		'coverUrl': value.coverUrl,
		'position': value.position,
	};
}
