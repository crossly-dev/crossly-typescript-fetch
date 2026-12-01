export interface ListWholesaleQuotesItemItems {
	id: string;
	platformListingId: string;
	listingVariantId?: string | null;
	slug?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	quantity: number;
	targetUnitPriceCents?: number | null;
	quotedUnitPriceCents?: number | null;
}
export function ListWholesaleQuotesItemItemsFromJSON(json: any): ListWholesaleQuotesItemItems {
	return ListWholesaleQuotesItemItemsFromJSONTyped(json, false);
}
export function ListWholesaleQuotesItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleQuotesItemItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'listingVariantId': json['listingVariantId'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'quantity': json['quantity'],
		'targetUnitPriceCents': json['targetUnitPriceCents'] ?? undefined,
		'quotedUnitPriceCents': json['quotedUnitPriceCents'] ?? undefined,
	};
}
export function ListWholesaleQuotesItemItemsToJSON(value?: ListWholesaleQuotesItemItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platformListingId': value.platformListingId,
		'listingVariantId': value.listingVariantId,
		'slug': value.slug,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'quantity': value.quantity,
		'targetUnitPriceCents': value.targetUnitPriceCents,
		'quotedUnitPriceCents': value.quotedUnitPriceCents,
	};
}
