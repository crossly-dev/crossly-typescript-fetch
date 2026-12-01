export interface ListWorldTradeTableListingsItem {
	id: string;
	items: Array<string>;
}
export function ListWorldTradeTableListingsItemFromJSON(json: any): ListWorldTradeTableListingsItem {
	return ListWorldTradeTableListingsItemFromJSONTyped(json, false);
}
export function ListWorldTradeTableListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeTableListingsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'items': json['items'],
	};
}
export function ListWorldTradeTableListingsItemToJSON(value?: ListWorldTradeTableListingsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'items': value.items,
	};
}
