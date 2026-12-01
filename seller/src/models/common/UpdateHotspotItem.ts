export interface UpdateHotspotItem {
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
export function UpdateHotspotItemFromJSON(json: any): UpdateHotspotItem {
	return UpdateHotspotItemFromJSONTyped(json, false);
}
export function UpdateHotspotItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotItem {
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
export function UpdateHotspotItemToJSON(value?: UpdateHotspotItem | null): any {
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
