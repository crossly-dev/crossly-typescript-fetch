export interface CreateListingLinkRequestSnapshot {
	title: string;
	price: number;
	quantity: number;
	status: CreateListingLinkRequestSnapshotStatusEnum;
	currency?: string;
	url?: string;
	images?: Array<string>;
	description?: string;
	sku?: string;
	identifiers?: { [key: string]: any; };
	condition?: string;
	brand?: string;
	categoryId?: string;
}
export enum CreateListingLinkRequestSnapshotStatusEnum {
	Active = 'active',
	Sold = 'sold',
	Ended = 'ended'
}
export function CreateListingLinkRequestSnapshotFromJSON(json: any): CreateListingLinkRequestSnapshot {
	return CreateListingLinkRequestSnapshotFromJSONTyped(json, false);
}
export function CreateListingLinkRequestSnapshotFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkRequestSnapshot {
	if (json == null) return json;
	return {
		'title': json['title'],
		'price': json['price'],
		'quantity': json['quantity'],
		'status': json['status'],
		'currency': json['currency'] ?? undefined,
		'url': json['url'] ?? undefined,
		'images': json['images'] ?? undefined,
		'description': json['description'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'identifiers': json['identifiers'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'categoryId': json['categoryId'] ?? undefined,
	};
}
export function CreateListingLinkRequestSnapshotToJSON(value?: CreateListingLinkRequestSnapshot | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'price': value.price,
		'quantity': value.quantity,
		'status': value.status,
		'currency': value.currency,
		'url': value.url,
		'images': value.images,
		'description': value.description,
		'sku': value.sku,
		'identifiers': value.identifiers,
		'condition': value.condition,
		'brand': value.brand,
		'categoryId': value.categoryId,
	};
}
