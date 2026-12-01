/** The listing's fields; omitted = the builder's sample listing. */
export interface CreateSkuPresetPreviewRequestFields {
	itemName?: string | null;
	brand?: string | null;
	category?: string | null;
	condition?: string | null;
	color?: string | null;
	size?: string | null;
	price?: any | null;
	source?: string | null;
	/** The item's location code, for `{location.code}`. */
	locationCode?: string | null;
}
export function CreateSkuPresetPreviewRequestFieldsFromJSON(json: any): CreateSkuPresetPreviewRequestFields {
	return CreateSkuPresetPreviewRequestFieldsFromJSONTyped(json, false);
}
export function CreateSkuPresetPreviewRequestFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewRequestFields {
	if (json == null) return json;
	return {
		'itemName': json['item_name'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'category': json['category'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'color': json['color'] ?? undefined,
		'size': json['size'] ?? undefined,
		'price': json['price'] ?? undefined,
		'source': json['source'] ?? undefined,
		'locationCode': json['location_code'] ?? undefined,
	};
}
export function CreateSkuPresetPreviewRequestFieldsToJSON(value?: CreateSkuPresetPreviewRequestFields | null): any {
	if (value == null) return value;
	return {
		'item_name': value.itemName,
		'brand': value.brand,
		'category': value.category,
		'condition': value.condition,
		'color': value.color,
		'size': value.size,
		'price': value.price,
		'source': value.source,
		'location_code': value.locationCode,
	};
}
