export interface ListBrandingDropsItemConfigPricing {
	discountCodesAllowed: boolean;
	cbxAccepted: boolean;
	priceCents?: number | null;
	memberPriceCents?: number | null;
	rewardsMultiplierBps?: number | null;
}
export function ListBrandingDropsItemConfigPricingFromJSON(json: any): ListBrandingDropsItemConfigPricing {
	return ListBrandingDropsItemConfigPricingFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigPricingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigPricing {
	if (json == null) return json;
	return {
		'discountCodesAllowed': json['discountCodesAllowed'],
		'cbxAccepted': json['cbxAccepted'],
		'priceCents': json['priceCents'] ?? undefined,
		'memberPriceCents': json['memberPriceCents'] ?? undefined,
		'rewardsMultiplierBps': json['rewardsMultiplierBps'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigPricingToJSON(value?: ListBrandingDropsItemConfigPricing | null): any {
	if (value == null) return value;
	return {
		'discountCodesAllowed': value.discountCodesAllowed,
		'cbxAccepted': value.cbxAccepted,
		'priceCents': value.priceCents,
		'memberPriceCents': value.memberPriceCents,
		'rewardsMultiplierBps': value.rewardsMultiplierBps,
	};
}
