import { StorefrontResponse3DataDraftTemplatesCatalog, StorefrontResponse3DataDraftTemplatesCatalogFromJSON, StorefrontResponse3DataDraftTemplatesCatalogToJSON } from './StorefrontResponse3DataDraftTemplatesCatalog.ts';
import { StorefrontResponse3DataDraftTemplatesProduct, StorefrontResponse3DataDraftTemplatesProductFromJSON, StorefrontResponse3DataDraftTemplatesProductToJSON } from './StorefrontResponse3DataDraftTemplatesProduct.ts';
export interface StorefrontResponse3DataDraftTemplates {
	product: StorefrontResponse3DataDraftTemplatesProduct;
	catalog: StorefrontResponse3DataDraftTemplatesCatalog;
}
export function StorefrontResponse3DataDraftTemplatesFromJSON(json: any): StorefrontResponse3DataDraftTemplates {
	return StorefrontResponse3DataDraftTemplatesFromJSONTyped(json, false);
}
export function StorefrontResponse3DataDraftTemplatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftTemplates {
	if (json == null) return json;
	return {
		'product': StorefrontResponse3DataDraftTemplatesProductFromJSON(json['product']),
		'catalog': StorefrontResponse3DataDraftTemplatesCatalogFromJSON(json['catalog']),
	};
}
export function StorefrontResponse3DataDraftTemplatesToJSON(value?: StorefrontResponse3DataDraftTemplates | null): any {
	if (value == null) return value;
	return {
		'product': StorefrontResponse3DataDraftTemplatesProductToJSON(value.product),
		'catalog': StorefrontResponse3DataDraftTemplatesCatalogToJSON(value.catalog),
	};
}
