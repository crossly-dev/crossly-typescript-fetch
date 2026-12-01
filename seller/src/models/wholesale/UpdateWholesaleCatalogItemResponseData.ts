export interface UpdateWholesaleCatalogItemResponseData {
	updated: number;
	missing: Array<string>;
}
export function UpdateWholesaleCatalogItemResponseDataFromJSON(json: any): UpdateWholesaleCatalogItemResponseData {
	return UpdateWholesaleCatalogItemResponseDataFromJSONTyped(json, false);
}
export function UpdateWholesaleCatalogItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemResponseData {
	if (json == null) return json;
	return {
		'updated': json['updated'],
		'missing': json['missing'],
	};
}
export function UpdateWholesaleCatalogItemResponseDataToJSON(value?: UpdateWholesaleCatalogItemResponseData | null): any {
	if (value == null) return value;
	return {
		'updated': value.updated,
		'missing': value.missing,
	};
}
