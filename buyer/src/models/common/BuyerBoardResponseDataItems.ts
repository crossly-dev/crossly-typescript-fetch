export interface BuyerBoardResponseDataItems {
	platformListingId: string;
	slug?: string | null;
	title?: string | null;
	priceCents: number;
	imageUrl?: string | null;
	available: boolean;
	x: number;
	y: number;
	w: number;
	z: number;
	note?: string | null;
}
export function BuyerBoardResponseDataItemsFromJSON(json: any): BuyerBoardResponseDataItems {
	return BuyerBoardResponseDataItemsFromJSONTyped(json, false);
}
export function BuyerBoardResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponseDataItems {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'available': json['available'],
		'x': json['x'],
		'y': json['y'],
		'w': json['w'],
		'z': json['z'],
		'note': json['note'] ?? undefined,
	};
}
export function BuyerBoardResponseDataItemsToJSON(value?: BuyerBoardResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'available': value.available,
		'x': value.x,
		'y': value.y,
		'w': value.w,
		'z': value.z,
		'note': value.note,
	};
}
