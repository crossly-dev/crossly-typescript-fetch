export interface ListWholesaleCatalogItemsItemTermsVerifiedOnly {
	value: boolean;
	source: ListWholesaleCatalogItemsItemTermsVerifiedOnlySourceEnum;
}
export enum ListWholesaleCatalogItemsItemTermsVerifiedOnlySourceEnum {
	Default = 'default',
	Item = 'item',
	Catalog = 'catalog',
	Profile = 'profile'
}
export function ListWholesaleCatalogItemsItemTermsVerifiedOnlyFromJSON(json: any): ListWholesaleCatalogItemsItemTermsVerifiedOnly {
	return ListWholesaleCatalogItemsItemTermsVerifiedOnlyFromJSONTyped(json, false);
}
export function ListWholesaleCatalogItemsItemTermsVerifiedOnlyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemTermsVerifiedOnly {
	if (json == null) return json;
	return {
		'value': json['value'],
		'source': json['source'],
	};
}
export function ListWholesaleCatalogItemsItemTermsVerifiedOnlyToJSON(value?: ListWholesaleCatalogItemsItemTermsVerifiedOnly | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'source': value.source,
	};
}
