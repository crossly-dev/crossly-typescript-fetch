export interface CreatePromoRulePreviewRequestDraftReward {
	/** % off, basis points (1000 = 10%). bogo: how much of each free unit comes off (default 10000 = free). */
	pctBps?: number;
	/** A fixed amount off the eligible items, in cents (tiered_bundle, spend_threshold). */
	amountCents?: number;
	/** free_gift: the platform listing given free once the conditions are met (one unit of it, when in the cart). */
	freeListingId?: string;
	/** bogo: free units per qualifying group (buy `minItems - cheapestFreeQty`, get the cheapest `cheapestFreeQty`). */
	cheapestFreeQty?: number;
	/** free_shipping_threshold: the store's postage comes off. */
	shippingFree?: boolean;
	/** tiered_bundle: more off as the bundle grows; the highest tier reached wins. Overrides pctBps. */
	tiers?: Array<{ [key: string]: any; }>;
}
export function CreatePromoRulePreviewRequestDraftRewardFromJSON(json: any): CreatePromoRulePreviewRequestDraftReward {
	return CreatePromoRulePreviewRequestDraftRewardFromJSONTyped(json, false);
}
export function CreatePromoRulePreviewRequestDraftRewardFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewRequestDraftReward {
	if (json == null) return json;
	return {
		'pctBps': json['pctBps'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'freeListingId': json['freeListingId'] ?? undefined,
		'cheapestFreeQty': json['cheapestFreeQty'] ?? undefined,
		'shippingFree': json['shippingFree'] ?? undefined,
		'tiers': json['tiers'] ?? undefined,
	};
}
export function CreatePromoRulePreviewRequestDraftRewardToJSON(value?: CreatePromoRulePreviewRequestDraftReward | null): any {
	if (value == null) return value;
	return {
		'pctBps': value.pctBps,
		'amountCents': value.amountCents,
		'freeListingId': value.freeListingId,
		'cheapestFreeQty': value.cheapestFreeQty,
		'shippingFree': value.shippingFree,
		'tiers': value.tiers,
	};
}
