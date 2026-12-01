import { ListWholesaleCatalogItemsItemOwn, ListWholesaleCatalogItemsItemOwnFromJSON, ListWholesaleCatalogItemsItemOwnToJSON } from './ListWholesaleCatalogItemsItemOwn.ts';
import { ListWholesaleCatalogItemsItemTerms, ListWholesaleCatalogItemsItemTermsFromJSON, ListWholesaleCatalogItemsItemTermsToJSON } from './ListWholesaleCatalogItemsItemTerms.ts';
import { UpdateWholesaleListingTierItem, UpdateWholesaleListingTierItemFromJSON, UpdateWholesaleListingTierItemToJSON } from './UpdateWholesaleListingTierItem.ts';
export interface ListWholesaleCatalogItemsItem {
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
	source: ListWholesaleCatalogItemsItemSourceEnum;
	/** Units the vault can ship for it now. */
	vaultUnits: number;
	wholesalePriceCents?: number | null;
	minOrderQuantity?: number | null;
	casePack?: number | null;
	tiers: Array<UpdateWholesaleListingTierItem>;
	own: ListWholesaleCatalogItemsItemOwn;
	terms: ListWholesaleCatalogItemsItemTerms;
}
export enum ListWholesaleCatalogItemsItemSourceEnum {
	Vault = 'vault',
	Listing = 'listing'
}
export function ListWholesaleCatalogItemsItemFromJSON(json: any): ListWholesaleCatalogItemsItem {
	return ListWholesaleCatalogItemsItemFromJSONTyped(json, false);
}
export function ListWholesaleCatalogItemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItem {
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
		'tiers': ((json['tiers'] as Array<any>).map(UpdateWholesaleListingTierItemFromJSON)),
		'own': ListWholesaleCatalogItemsItemOwnFromJSON(json['own']),
		'terms': ListWholesaleCatalogItemsItemTermsFromJSON(json['terms']),
	};
}
export function ListWholesaleCatalogItemsItemToJSON(value?: ListWholesaleCatalogItemsItem | null): any {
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
		'tiers': ((value.tiers as Array<any>).map(UpdateWholesaleListingTierItemToJSON)),
		'own': ListWholesaleCatalogItemsItemOwnToJSON(value.own),
		'terms': ListWholesaleCatalogItemsItemTermsToJSON(value.terms),
	};
}
