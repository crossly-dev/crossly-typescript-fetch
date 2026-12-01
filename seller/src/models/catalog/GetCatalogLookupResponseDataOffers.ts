import { exists } from '../../runtime.ts';
import { GetCatalogLookupResponseDataOffersCatalog, GetCatalogLookupResponseDataOffersCatalogFromJSON, GetCatalogLookupResponseDataOffersCatalogToJSON } from './GetCatalogLookupResponseDataOffersCatalog.ts';
export interface GetCatalogLookupResponseDataOffers {
	kind: GetCatalogLookupResponseDataOffersKindEnum;
	priceCents: number;
	currency: string;
	condition?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	url: string;
	/** Null on an order-book ask, which is a price rather than a purchasable listing. */
	listingSlug?: string | null;
	available?: number | null;
	catalog?: GetCatalogLookupResponseDataOffersCatalog | null;
}
export enum GetCatalogLookupResponseDataOffersKindEnum {
	Listing = 'listing',
	Ask = 'ask'
}
export function GetCatalogLookupResponseDataOffersFromJSON(json: any): GetCatalogLookupResponseDataOffers {
	return GetCatalogLookupResponseDataOffersFromJSONTyped(json, false);
}
export function GetCatalogLookupResponseDataOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseDataOffers {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'priceCents': json['priceCents'],
		'currency': json['currency'],
		'condition': json['condition'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'url': json['url'],
		'listingSlug': json['listingSlug'] ?? undefined,
		'available': json['available'] ?? undefined,
		'catalog': !exists(json, 'catalog') ? undefined : GetCatalogLookupResponseDataOffersCatalogFromJSON(json['catalog']),
	};
}
export function GetCatalogLookupResponseDataOffersToJSON(value?: GetCatalogLookupResponseDataOffers | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'condition': value.condition,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'url': value.url,
		'listingSlug': value.listingSlug,
		'available': value.available,
		'catalog': GetCatalogLookupResponseDataOffersCatalogToJSON(value.catalog),
	};
}
