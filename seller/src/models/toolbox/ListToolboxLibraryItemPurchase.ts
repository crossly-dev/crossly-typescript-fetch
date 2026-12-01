export interface ListToolboxLibraryItemPurchase {
	id: string;
	paidAt?: string | null;
}
export function ListToolboxLibraryItemPurchaseFromJSON(json: any): ListToolboxLibraryItemPurchase {
	return ListToolboxLibraryItemPurchaseFromJSONTyped(json, false);
}
export function ListToolboxLibraryItemPurchaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxLibraryItemPurchase {
	if (json == null) return json;
	return {
		'id': json['id'],
		'paidAt': json['paidAt'] ?? undefined,
	};
}
export function ListToolboxLibraryItemPurchaseToJSON(value?: ListToolboxLibraryItemPurchase | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'paidAt': value.paidAt,
	};
}
