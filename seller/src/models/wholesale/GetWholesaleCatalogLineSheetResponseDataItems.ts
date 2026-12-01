import { GetWholesaleCatalogLineSheetResponseDataItemsTerms, GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSON, GetWholesaleCatalogLineSheetResponseDataItemsTermsToJSON } from './GetWholesaleCatalogLineSheetResponseDataItemsTerms.ts';
import { ListWholesaleCatalogItemsItemOwn, ListWholesaleCatalogItemsItemOwnFromJSON, ListWholesaleCatalogItemsItemOwnToJSON } from './ListWholesaleCatalogItemsItemOwn.ts';
export interface GetWholesaleCatalogLineSheetResponseDataItems {
	platformListingId: string;
	position: number;
	slug: string;
	title?: string | null;
	imageUrl?: string | null;
	sku?: string | null;
	priceCents?: number | null;
	quantityAvailable?: number | null;
	status: string;
	/** Where the catalog sells it from: the listing's stock, or its units in the vault (§V7). */
	source: GetWholesaleCatalogLineSheetResponseDataItemsSourceEnum;
	/** Units the vault can ship for it now. */
	vaultUnits: number;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
	tiers: Array<{ [key: string]: any; }>;
	own: ListWholesaleCatalogItemsItemOwn;
	terms: GetWholesaleCatalogLineSheetResponseDataItemsTerms;
}
export enum GetWholesaleCatalogLineSheetResponseDataItemsSourceEnum {
	Vault = 'vault',
	Listing = 'listing'
}
export function GetWholesaleCatalogLineSheetResponseDataItemsFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataItems {
	return GetWholesaleCatalogLineSheetResponseDataItemsFromJSONTyped(json, false);
}
export function GetWholesaleCatalogLineSheetResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataItems {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'position': json['position'],
		'slug': json['slug'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'quantityAvailable': json['quantityAvailable'] ?? undefined,
		'status': json['status'],
		'source': json['source'],
		'vaultUnits': json['vaultUnits'],
		'wholesalePriceCents': json['wholesalePriceCents'] ?? undefined,
		'minOrderQuantity': json['minOrderQuantity'] ?? undefined,
		'casePack': json['casePack'] ?? undefined,
		'tiers': json['tiers'],
		'own': ListWholesaleCatalogItemsItemOwnFromJSON(json['own']),
		'terms': GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSON(json['terms']),
	};
}
export function GetWholesaleCatalogLineSheetResponseDataItemsToJSON(value?: GetWholesaleCatalogLineSheetResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'position': value.position,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'sku': value.sku,
		'priceCents': value.priceCents,
		'quantityAvailable': value.quantityAvailable,
		'status': value.status,
		'source': value.source,
		'vaultUnits': value.vaultUnits,
		'wholesalePriceCents': value.wholesalePriceCents,
		'minOrderQuantity': value.minOrderQuantity,
		'casePack': value.casePack,
		'tiers': value.tiers,
		'own': ListWholesaleCatalogItemsItemOwnToJSON(value.own),
		'terms': GetWholesaleCatalogLineSheetResponseDataItemsTermsToJSON(value.terms),
	};
}
