export interface ListBuyerSizeMemoryPromptsItem {
	purchaseId: string;
	title: string;
	brand?: string | null;
	size?: string | null;
	imageUrl: string;
}
export function ListBuyerSizeMemoryPromptsItemFromJSON(json: any): ListBuyerSizeMemoryPromptsItem {
	return ListBuyerSizeMemoryPromptsItemFromJSONTyped(json, false);
}
export function ListBuyerSizeMemoryPromptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemoryPromptsItem {
	if (json == null) return json;
	return {
		'purchaseId': json['purchaseId'],
		'title': json['title'],
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'imageUrl': json['imageUrl'],
	};
}
export function ListBuyerSizeMemoryPromptsItemToJSON(value?: ListBuyerSizeMemoryPromptsItem | null): any {
	if (value == null) return value;
	return {
		'purchaseId': value.purchaseId,
		'title': value.title,
		'brand': value.brand,
		'size': value.size,
		'imageUrl': value.imageUrl,
	};
}
