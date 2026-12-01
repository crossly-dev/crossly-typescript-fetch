export interface CreateBuyerMonitorRequestQuery {
	/** Watch ONE listing. Required for back_in_stock — see below. */
	slug?: string;
	q?: string;
	brand?: string;
	category?: string;
	condition?: string;
	seller?: string;
	minPriceCents?: number;
	maxPriceCents?: number;
}
export function CreateBuyerMonitorRequestQueryFromJSON(json: any): CreateBuyerMonitorRequestQuery {
	return CreateBuyerMonitorRequestQueryFromJSONTyped(json, false);
}
export function CreateBuyerMonitorRequestQueryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMonitorRequestQuery {
	if (json == null) return json;
	return {
		'slug': json['slug'] ?? undefined,
		'q': json['q'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'category': json['category'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'seller': json['seller'] ?? undefined,
		'minPriceCents': json['minPriceCents'] ?? undefined,
		'maxPriceCents': json['maxPriceCents'] ?? undefined,
	};
}
export function CreateBuyerMonitorRequestQueryToJSON(value?: CreateBuyerMonitorRequestQuery | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'q': value.q,
		'brand': value.brand,
		'category': value.category,
		'condition': value.condition,
		'seller': value.seller,
		'minPriceCents': value.minPriceCents,
		'maxPriceCents': value.maxPriceCents,
	};
}
