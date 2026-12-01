export interface GetSellerProfileResponseDataInventory {
	id: string;
	title: string;
	price?: number | null;
	images: Array<string>;
}
export function GetSellerProfileResponseDataInventoryFromJSON(json: any): GetSellerProfileResponseDataInventory {
	return GetSellerProfileResponseDataInventoryFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataInventoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataInventory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'price': json['price'] ?? undefined,
		'images': json['images'],
	};
}
export function GetSellerProfileResponseDataInventoryToJSON(value?: GetSellerProfileResponseDataInventory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'price': value.price,
		'images': value.images,
	};
}
