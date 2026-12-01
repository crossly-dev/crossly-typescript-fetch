export interface ListProductSetMembersItem {
	id: string;
	title?: string | null;
	sku?: string | null;
	brand?: string | null;
	price?: string | null;
	status: string;
	quantityAvailable?: number | null;
	image?: string | null;
	createdAt: Date;
}
export function ListProductSetMembersItemFromJSON(json: any): ListProductSetMembersItem {
	return ListProductSetMembersItemFromJSONTyped(json, false);
}
export function ListProductSetMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetMembersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'price': json['price'] ?? undefined,
		'status': json['status'],
		'quantityAvailable': json['quantityAvailable'] ?? undefined,
		'image': json['image'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListProductSetMembersItemToJSON(value?: ListProductSetMembersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'sku': value.sku,
		'brand': value.brand,
		'price': value.price,
		'status': value.status,
		'quantityAvailable': value.quantityAvailable,
		'image': value.image,
		'createdAt': (value.createdAt.toISOString()),
	};
}
