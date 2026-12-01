/**
 * eBay-imposed monthly selling cap (quantity + $$) fetched from
 * Trading API GetMyeBaySelling. These are HARD blocks — past them,
 * `publishOffer` returns an error. Distinct from the free-tier
 * `limit` (which is just a fee threshold). Null when seller has
 * no caps (established accounts) or the Trading call failed.
 */
export interface GetPlatformLimitResponseEbaySellingCap {
	/** Monthly $$ ceiling — null when seller has no $$ cap set. */
	amountLimit?: number | null;
	amountUsed?: number | null;
	/** Monthly item-count ceiling — null when seller has no qty cap. */
	quantityLimit?: number | null;
	quantityUsed?: number | null;
	currency: string;
	/** ISO timestamp this was fetched (used for cache freshness display). */
	fetchedAt: string;
}
export function GetPlatformLimitResponseEbaySellingCapFromJSON(json: any): GetPlatformLimitResponseEbaySellingCap {
	return GetPlatformLimitResponseEbaySellingCapFromJSONTyped(json, false);
}
export function GetPlatformLimitResponseEbaySellingCapFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPlatformLimitResponseEbaySellingCap {
	if (json == null) return json;
	return {
		'amountLimit': json['amountLimit'] ?? undefined,
		'amountUsed': json['amountUsed'] ?? undefined,
		'quantityLimit': json['quantityLimit'] ?? undefined,
		'quantityUsed': json['quantityUsed'] ?? undefined,
		'currency': json['currency'],
		'fetchedAt': json['fetchedAt'],
	};
}
export function GetPlatformLimitResponseEbaySellingCapToJSON(value?: GetPlatformLimitResponseEbaySellingCap | null): any {
	if (value == null) return value;
	return {
		'amountLimit': value.amountLimit,
		'amountUsed': value.amountUsed,
		'quantityLimit': value.quantityLimit,
		'quantityUsed': value.quantityUsed,
		'currency': value.currency,
		'fetchedAt': value.fetchedAt,
	};
}
