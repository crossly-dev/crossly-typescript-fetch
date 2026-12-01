export interface CreateVariationGroupResponseDataMembers {
	listingId: string;
	axisValue?: string | null;
	/** The member's value on every axis of a multi-axis group; null on a single-axis member. */
	options?: { [key: string]: any; } | null;
	sortKey: number;
	title?: string | null;
	price?: string | null;
	images?: Array<string> | null;
	status: string;
	sku?: string | null;
	quantityAvailable: number;
}
export function CreateVariationGroupResponseDataMembersFromJSON(json: any): CreateVariationGroupResponseDataMembers {
	return CreateVariationGroupResponseDataMembersFromJSONTyped(json, false);
}
export function CreateVariationGroupResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponseDataMembers {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'axisValue': json['axisValue'] ?? undefined,
		'options': json['options'] ?? undefined,
		'sortKey': json['sortKey'],
		'title': json['title'] ?? undefined,
		'price': json['price'] ?? undefined,
		'images': json['images'] ?? undefined,
		'status': json['status'],
		'sku': json['sku'] ?? undefined,
		'quantityAvailable': json['quantityAvailable'],
	};
}
export function CreateVariationGroupResponseDataMembersToJSON(value?: CreateVariationGroupResponseDataMembers | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'axisValue': value.axisValue,
		'options': value.options,
		'sortKey': value.sortKey,
		'title': value.title,
		'price': value.price,
		'images': value.images,
		'status': value.status,
		'sku': value.sku,
		'quantityAvailable': value.quantityAvailable,
	};
}
