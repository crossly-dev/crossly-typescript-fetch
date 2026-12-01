export interface GetWholesaleCatalogShareResponseData {
	catalogId: string;
	/** Null until the seller has a shop username (the buyer page needs one). */
	url?: string | null;
}
export function GetWholesaleCatalogShareResponseDataFromJSON(json: any): GetWholesaleCatalogShareResponseData {
	return GetWholesaleCatalogShareResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleCatalogShareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogShareResponseData {
	if (json == null) return json;
	return {
		'catalogId': json['catalogId'],
		'url': json['url'] ?? undefined,
	};
}
export function GetWholesaleCatalogShareResponseDataToJSON(value?: GetWholesaleCatalogShareResponseData | null): any {
	if (value == null) return value;
	return {
		'catalogId': value.catalogId,
		'url': value.url,
	};
}
