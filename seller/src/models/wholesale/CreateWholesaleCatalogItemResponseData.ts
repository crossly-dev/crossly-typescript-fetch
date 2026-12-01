export interface CreateWholesaleCatalogItemResponseData {
	added: number;
	updated: number;
}
export function CreateWholesaleCatalogItemResponseDataFromJSON(json: any): CreateWholesaleCatalogItemResponseData {
	return CreateWholesaleCatalogItemResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemResponseData {
	if (json == null) return json;
	return {
		'added': json['added'],
		'updated': json['updated'],
	};
}
export function CreateWholesaleCatalogItemResponseDataToJSON(value?: CreateWholesaleCatalogItemResponseData | null): any {
	if (value == null) return value;
	return {
		'added': value.added,
		'updated': value.updated,
	};
}
