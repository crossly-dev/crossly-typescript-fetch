import { ListWorldTradeMineItemItems, ListWorldTradeMineItemItemsFromJSON, ListWorldTradeMineItemItemsToJSON } from './ListWorldTradeMineItemItems.ts';
export interface ListWorldTradeMineItem {
	id: string;
	status: string;
	createdAt: Date;
	items: Array<ListWorldTradeMineItemItems>;
}
export function ListWorldTradeMineItemFromJSON(json: any): ListWorldTradeMineItem {
	return ListWorldTradeMineItemFromJSONTyped(json, false);
}
export function ListWorldTradeMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeMineItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'createdAt': (new Date(json['createdAt'])),
		'items': ((json['items'] as Array<any>).map(ListWorldTradeMineItemItemsFromJSON)),
	};
}
export function ListWorldTradeMineItemToJSON(value?: ListWorldTradeMineItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'createdAt': (value.createdAt.toISOString()),
		'items': ((value.items as Array<any>).map(ListWorldTradeMineItemItemsToJSON)),
	};
}
