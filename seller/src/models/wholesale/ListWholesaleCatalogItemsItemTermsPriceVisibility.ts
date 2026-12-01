export interface ListWholesaleCatalogItemsItemTermsPriceVisibility {
	value: ListWholesaleCatalogItemsItemTermsPriceVisibilityValueEnum;
	source: ListWholesaleCatalogItemsItemTermsPriceVisibilitySourceEnum;
}
export enum ListWholesaleCatalogItemsItemTermsPriceVisibilityValueEnum {
	Approved = 'approved',
	Everyone = 'everyone'
}/**
*/
export enum ListWholesaleCatalogItemsItemTermsPriceVisibilitySourceEnum {
	Default = 'default',
	Item = 'item',
	Catalog = 'catalog',
	Profile = 'profile'
}
export function ListWholesaleCatalogItemsItemTermsPriceVisibilityFromJSON(json: any): ListWholesaleCatalogItemsItemTermsPriceVisibility {
	return ListWholesaleCatalogItemsItemTermsPriceVisibilityFromJSONTyped(json, false);
}
export function ListWholesaleCatalogItemsItemTermsPriceVisibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemTermsPriceVisibility {
	if (json == null) return json;
	return {
		'value': json['value'],
		'source': json['source'],
	};
}
export function ListWholesaleCatalogItemsItemTermsPriceVisibilityToJSON(value?: ListWholesaleCatalogItemsItemTermsPriceVisibility | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'source': value.source,
	};
}
