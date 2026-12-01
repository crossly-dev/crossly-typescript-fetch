export interface ListWorldAvatarStockItem {
	inventoryItemId: string;
	title: string;
	imageUrl?: string | null;
	slot: string;
}
export function ListWorldAvatarStockItemFromJSON(json: any): ListWorldAvatarStockItem {
	return ListWorldAvatarStockItemFromJSONTyped(json, false);
}
export function ListWorldAvatarStockItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarStockItem {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'slot': json['slot'],
	};
}
export function ListWorldAvatarStockItemToJSON(value?: ListWorldAvatarStockItem | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'slot': value.slot,
	};
}
