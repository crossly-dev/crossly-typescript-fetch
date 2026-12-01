import { ListWholesaleCatalogItemsItemTerms, ListWholesaleCatalogItemsItemTermsFromJSON, ListWholesaleCatalogItemsItemTermsToJSON } from './ListWholesaleCatalogItemsItemTerms.ts';
export interface GetWholesaleTermPreviewResponseData {
	scope: GetWholesaleTermPreviewResponseDataScopeEnum;
	catalogId?: string | null;
	platformListingId?: string | null;
	storefrontId?: string | null;
	terms: ListWholesaleCatalogItemsItemTerms;
}
export enum GetWholesaleTermPreviewResponseDataScopeEnum {
	Item = 'item',
	Catalog = 'catalog',
	Profile = 'profile'
}
export function GetWholesaleTermPreviewResponseDataFromJSON(json: any): GetWholesaleTermPreviewResponseData {
	return GetWholesaleTermPreviewResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleTermPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleTermPreviewResponseData {
	if (json == null) return json;
	return {
		'scope': json['scope'],
		'catalogId': json['catalogId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'terms': ListWholesaleCatalogItemsItemTermsFromJSON(json['terms']),
	};
}
export function GetWholesaleTermPreviewResponseDataToJSON(value?: GetWholesaleTermPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'scope': value.scope,
		'catalogId': value.catalogId,
		'platformListingId': value.platformListingId,
		'storefrontId': value.storefrontId,
		'terms': ListWholesaleCatalogItemsItemTermsToJSON(value.terms),
	};
}
