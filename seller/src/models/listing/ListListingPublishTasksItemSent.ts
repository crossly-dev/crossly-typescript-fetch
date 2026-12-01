/** What was sent; null when the path did not record it. */
export interface ListListingPublishTasksItemSent {
	title?: string | null;
	price?: string | null;
	condition?: string | null;
	brand?: string | null;
	size?: string | null;
	category?: string | null;
	photos?: number | null;
	accountSlot?: number | null;
	/** An update: which fields it pushed. */
	fields?: Array<string> | null;
}
export function ListListingPublishTasksItemSentFromJSON(json: any): ListListingPublishTasksItemSent {
	return ListListingPublishTasksItemSentFromJSONTyped(json, false);
}
export function ListListingPublishTasksItemSentFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingPublishTasksItemSent {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'price': json['price'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'category': json['category'] ?? undefined,
		'photos': json['photos'] ?? undefined,
		'accountSlot': json['accountSlot'] ?? undefined,
		'fields': json['fields'] ?? undefined,
	};
}
export function ListListingPublishTasksItemSentToJSON(value?: ListListingPublishTasksItemSent | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'price': value.price,
		'condition': value.condition,
		'brand': value.brand,
		'size': value.size,
		'category': value.category,
		'photos': value.photos,
		'accountSlot': value.accountSlot,
		'fields': value.fields,
	};
}
