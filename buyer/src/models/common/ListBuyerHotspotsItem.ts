export interface ListBuyerHotspotsItem {
	platformListingId: string;
	x: number;
	y: number;
	label?: string | null;
	slug?: string | null;
	title?: string | null;
	priceCents: number;
	imageUrl?: string | null;
	available: boolean;
}
export function ListBuyerHotspotsItemFromJSON(json: any): ListBuyerHotspotsItem {
	return ListBuyerHotspotsItemFromJSONTyped(json, false);
}
export function ListBuyerHotspotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHotspotsItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'x': json['x'],
		'y': json['y'],
		'label': json['label'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'available': json['available'],
	};
}
export function ListBuyerHotspotsItemToJSON(value?: ListBuyerHotspotsItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'x': value.x,
		'y': value.y,
		'label': value.label,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'available': value.available,
	};
}
