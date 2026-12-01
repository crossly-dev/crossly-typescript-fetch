export interface ListListingRevisionsItemDiff {
	brand?: { [key: string]: any; } | null;
	description?: { [key: string]: any; } | null;
	category?: { [key: string]: any; } | null;
	images?: { [key: string]: any; } | null;
	sku?: { [key: string]: any; } | null;
	quantity?: { [key: string]: any; } | null;
	condition?: { [key: string]: any; } | null;
	size?: { [key: string]: any; } | null;
	color?: { [key: string]: any; } | null;
	tags?: { [key: string]: any; } | null;
	title?: { [key: string]: any; } | null;
	price?: { [key: string]: any; } | null;
}
export function ListListingRevisionsItemDiffFromJSON(json: any): ListListingRevisionsItemDiff {
	return ListListingRevisionsItemDiffFromJSONTyped(json, false);
}
export function ListListingRevisionsItemDiffFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingRevisionsItemDiff {
	if (json == null) return json;
	return {
		'brand': json['brand'] ?? undefined,
		'description': json['description'] ?? undefined,
		'category': json['category'] ?? undefined,
		'images': json['images'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'size': json['size'] ?? undefined,
		'color': json['color'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'title': json['title'] ?? undefined,
		'price': json['price'] ?? undefined,
	};
}
export function ListListingRevisionsItemDiffToJSON(value?: ListListingRevisionsItemDiff | null): any {
	if (value == null) return value;
	return {
		'brand': value.brand,
		'description': value.description,
		'category': value.category,
		'images': value.images,
		'sku': value.sku,
		'quantity': value.quantity,
		'condition': value.condition,
		'size': value.size,
		'color': value.color,
		'tags': value.tags,
		'title': value.title,
		'price': value.price,
	};
}
