export interface GetListingFacetResponse {
	brands: Array<string>;
	categories: Array<string>;
}
export function GetListingFacetResponseFromJSON(json: any): GetListingFacetResponse {
	return GetListingFacetResponseFromJSONTyped(json, false);
}
export function GetListingFacetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingFacetResponse {
	if (json == null) return json;
	return {
		'brands': json['brands'],
		'categories': json['categories'],
	};
}
export function GetListingFacetResponseToJSON(value?: GetListingFacetResponse | null): any {
	if (value == null) return value;
	return {
		'brands': value.brands,
		'categories': value.categories,
	};
}
