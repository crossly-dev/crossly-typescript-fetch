/** /site/:slug/products and /collections/*: the catalog. */
export interface StorefrontResponse3DataDraftTemplatesCatalog {
	showFilters: boolean;
	showSort: boolean;
}
export function StorefrontResponse3DataDraftTemplatesCatalogFromJSON(json: any): StorefrontResponse3DataDraftTemplatesCatalog {
	return StorefrontResponse3DataDraftTemplatesCatalogFromJSONTyped(json, false);
}
export function StorefrontResponse3DataDraftTemplatesCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftTemplatesCatalog {
	if (json == null) return json;
	return {
		'showFilters': json['showFilters'],
		'showSort': json['showSort'],
	};
}
export function StorefrontResponse3DataDraftTemplatesCatalogToJSON(value?: StorefrontResponse3DataDraftTemplatesCatalog | null): any {
	if (value == null) return value;
	return {
		'showFilters': value.showFilters,
		'showSort': value.showSort,
	};
}
