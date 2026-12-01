export interface ListBuyerRegistryGiftsItem {
	id: string;
	itemTitle: string;
	quantity: number;
	giverName: string;
	message?: string | null;
	thanked: boolean;
	createdAt: string;
}
export function ListBuyerRegistryGiftsItemFromJSON(json: any): ListBuyerRegistryGiftsItem {
	return ListBuyerRegistryGiftsItemFromJSONTyped(json, false);
}
export function ListBuyerRegistryGiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerRegistryGiftsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'itemTitle': json['itemTitle'],
		'quantity': json['quantity'],
		'giverName': json['giverName'],
		'message': json['message'] ?? undefined,
		'thanked': json['thanked'],
		'createdAt': json['createdAt'],
	};
}
export function ListBuyerRegistryGiftsItemToJSON(value?: ListBuyerRegistryGiftsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'itemTitle': value.itemTitle,
		'quantity': value.quantity,
		'giverName': value.giverName,
		'message': value.message,
		'thanked': value.thanked,
		'createdAt': value.createdAt,
	};
}
