import { ListWorldOutfitsItemAppearance, ListWorldOutfitsItemAppearanceFromJSON, ListWorldOutfitsItemAppearanceToJSON } from './ListWorldOutfitsItemAppearance.ts';
import { ListWorldOutfitsItemItems, ListWorldOutfitsItemItemsFromJSON, ListWorldOutfitsItemItemsToJSON } from './ListWorldOutfitsItemItems.ts';
export interface ListWorldOutfitsItem {
	id: string;
	name: string;
	appearance: ListWorldOutfitsItemAppearance;
	items: Array<ListWorldOutfitsItemItems>;
	createdAt: string;
	updatedAt: string;
}
export function ListWorldOutfitsItemFromJSON(json: any): ListWorldOutfitsItem {
	return ListWorldOutfitsItemFromJSONTyped(json, false);
}
export function ListWorldOutfitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldOutfitsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'appearance': ListWorldOutfitsItemAppearanceFromJSON(json['appearance']),
		'items': ((json['items'] as Array<any>).map(ListWorldOutfitsItemItemsFromJSON)),
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListWorldOutfitsItemToJSON(value?: ListWorldOutfitsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'appearance': ListWorldOutfitsItemAppearanceToJSON(value.appearance),
		'items': ((value.items as Array<any>).map(ListWorldOutfitsItemItemsToJSON)),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
