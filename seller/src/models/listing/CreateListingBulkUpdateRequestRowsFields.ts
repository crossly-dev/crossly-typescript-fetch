export interface CreateListingBulkUpdateRequestRowsFields {
	title?: { [key: string]: any; };
	description?: { [key: string]: any; };
	price?: { [key: string]: any; };
	condition?: { [key: string]: any; };
	brand?: { [key: string]: any; };
	size?: { [key: string]: any; };
	colors?: { [key: string]: any; };
	/**
	 * No platform: the master category ("Shoes", or { main, sub, sub2 }). With one: that marketplace's own
	 * category id on its override.
	 */
	categoryId?: { [key: string]: any; };
	/** `set` replaces the tags; `add` / `remove` edit them (case-insensitive, order kept). */
	tags?: { [key: string]: any; };
	/**
	 * The listing's own advertised quantity (as the editor sets it): `set` it, or `adjust` it by +/- n (never
	 * below 0).
	 */
	quantity?: { [key: string]: any; };
	/** What the seller paid, in dollars (null clears). Written to the listing's inventory item; never published. */
	cogs?: { [key: string]: any; };
	/** `set` a SKU (null clears), or generate one per listing from a saved SKU preset's template. */
	sku?: { [key: string]: any; };
	/** Apply a saved Return / Shipping / Payment policy preset (`set`, its id), or `clear` one kind's pick. */
	policyPresetId?: { [key: string]: any; };
	/** Package weight (lb + oz) and box (inches). Omitted keys are left alone; null clears. */
	_package?: { [key: string]: any; };
	/** Turn best offers on or off on every offer-taking marketplace the listing is on. */
	acceptOffers?: { [key: string]: any; };
	/** The auto-decline floor on those marketplaces: `set` dollars (null clears), or `percentOfPrice` of the price. */
	offerFloor?: { [key: string]: any; };
	/** One marketplace's own price. */
	platformPrice?: { [key: string]: any; };
	/** A standard footer: `append` it (once) to every description, or `remove` it. */
	descriptionFooter?: { [key: string]: any; };
}
export function CreateListingBulkUpdateRequestRowsFieldsFromJSON(json: any): CreateListingBulkUpdateRequestRowsFields {
	return CreateListingBulkUpdateRequestRowsFieldsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateRequestRowsFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateRequestRowsFields {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'price': json['price'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'colors': json['colors'] ?? undefined,
		'categoryId': json['categoryId'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'cogs': json['cogs'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'policyPresetId': json['policyPresetId'] ?? undefined,
		'_package': json['package'] ?? undefined,
		'acceptOffers': json['acceptOffers'] ?? undefined,
		'offerFloor': json['offerFloor'] ?? undefined,
		'platformPrice': json['platformPrice'] ?? undefined,
		'descriptionFooter': json['descriptionFooter'] ?? undefined,
	};
}
export function CreateListingBulkUpdateRequestRowsFieldsToJSON(value?: CreateListingBulkUpdateRequestRowsFields | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'price': value.price,
		'condition': value.condition,
		'brand': value.brand,
		'size': value.size,
		'colors': value.colors,
		'categoryId': value.categoryId,
		'tags': value.tags,
		'quantity': value.quantity,
		'cogs': value.cogs,
		'sku': value.sku,
		'policyPresetId': value.policyPresetId,
		'package': value._package,
		'acceptOffers': value.acceptOffers,
		'offerFloor': value.offerFloor,
		'platformPrice': value.platformPrice,
		'descriptionFooter': value.descriptionFooter,
	};
}
