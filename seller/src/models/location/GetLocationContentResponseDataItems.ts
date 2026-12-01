export interface GetLocationContentResponseDataItems {
	id: string;
	title?: string | null;
	sku?: string | null;
	imageUrl?: string | null;
	/** Units possessed (inventory_items.quantity). */
	quantity: number;
	quantityAvailable: number;
	/** Identified units of this item placed somewhere else. */
	unitsElsewhere: number;
}
export function GetLocationContentResponseDataItemsFromJSON(json: any): GetLocationContentResponseDataItems {
	return GetLocationContentResponseDataItemsFromJSONTyped(json, false);
}
export function GetLocationContentResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'quantity': json['quantity'],
		'quantityAvailable': json['quantityAvailable'],
		'unitsElsewhere': json['unitsElsewhere'],
	};
}
export function GetLocationContentResponseDataItemsToJSON(value?: GetLocationContentResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'sku': value.sku,
		'imageUrl': value.imageUrl,
		'quantity': value.quantity,
		'quantityAvailable': value.quantityAvailable,
		'unitsElsewhere': value.unitsElsewhere,
	};
}
