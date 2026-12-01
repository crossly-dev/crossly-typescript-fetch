import { BuyerWholesaleOrderSheetResponseDataLinesFlagsItem, BuyerWholesaleOrderSheetResponseDataLinesFlagsItemFromJSON, BuyerWholesaleOrderSheetResponseDataLinesFlagsItemToJSON } from './BuyerWholesaleOrderSheetResponseDataLinesFlagsItem.ts';
import { BuyerWholesaleOrderSheetResponseDataLinesTerms, BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON, BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON } from './BuyerWholesaleOrderSheetResponseDataLinesTerms.ts';
export interface BuyerWholesaleOrderSheetResponseDataLines {
	platformListingId: string;
	listingVariantId?: string | null;
	variantName?: string | null;
	catalogId?: string | null;
	sellerUserId?: string | null;
	slug?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	sku?: string | null;
	category?: string | null;
	quantity: number;
	/** Today's unit price at this quantity; null when hidden or unavailable. */
	unitPriceCents?: number | null;
	pricesHidden: boolean;
	/** Units buyable now; null = untracked. */
	stock?: number | null;
	available: boolean;
	terms: BuyerWholesaleOrderSheetResponseDataLinesTerms;
	flags: Array<BuyerWholesaleOrderSheetResponseDataLinesFlagsItem>;
}
export function BuyerWholesaleOrderSheetResponseDataLinesFromJSON(json: any): BuyerWholesaleOrderSheetResponseDataLines {
	return BuyerWholesaleOrderSheetResponseDataLinesFromJSONTyped(json, false);
}
export function BuyerWholesaleOrderSheetResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseDataLines {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'listingVariantId': json['listingVariantId'] ?? undefined,
		'variantName': json['variantName'] ?? undefined,
		'catalogId': json['catalogId'] ?? undefined,
		'sellerUserId': json['sellerUserId'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'category': json['category'] ?? undefined,
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'] ?? undefined,
		'pricesHidden': json['pricesHidden'],
		'stock': json['stock'] ?? undefined,
		'available': json['available'],
		'terms': BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON(json['terms']),
		'flags': ((json['flags'] as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesFlagsItemFromJSON)),
	};
}
export function BuyerWholesaleOrderSheetResponseDataLinesToJSON(value?: BuyerWholesaleOrderSheetResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'listingVariantId': value.listingVariantId,
		'variantName': value.variantName,
		'catalogId': value.catalogId,
		'sellerUserId': value.sellerUserId,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'sku': value.sku,
		'category': value.category,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
		'pricesHidden': value.pricesHidden,
		'stock': value.stock,
		'available': value.available,
		'terms': BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON(value.terms),
		'flags': ((value.flags as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesFlagsItemToJSON)),
	};
}
