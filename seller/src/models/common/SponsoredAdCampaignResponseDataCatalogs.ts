export interface SponsoredAdCampaignResponseDataCatalogs {
	spendCents: number;
	impressions: number;
	clicks: number;
	/** clicks / impressions, 0..1 */
	ctr: number;
	/** spend / clicks, cents */
	avgCpcCents: number;
	orders: number;
	revenueCents: number;
	/** revenue / spend; null with no spend */
	roas?: number | null;
	catalogId: string;
	catalogName: string;
	catalogSlug?: string | null;
}
export function SponsoredAdCampaignResponseDataCatalogsFromJSON(json: any): SponsoredAdCampaignResponseDataCatalogs {
	return SponsoredAdCampaignResponseDataCatalogsFromJSONTyped(json, false);
}
export function SponsoredAdCampaignResponseDataCatalogsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataCatalogs {
	if (json == null) return json;
	return {
		'spendCents': json['spendCents'],
		'impressions': json['impressions'],
		'clicks': json['clicks'],
		'ctr': json['ctr'],
		'avgCpcCents': json['avgCpcCents'],
		'orders': json['orders'],
		'revenueCents': json['revenueCents'],
		'roas': json['roas'] ?? undefined,
		'catalogId': json['catalogId'],
		'catalogName': json['catalogName'],
		'catalogSlug': json['catalogSlug'] ?? undefined,
	};
}
export function SponsoredAdCampaignResponseDataCatalogsToJSON(value?: SponsoredAdCampaignResponseDataCatalogs | null): any {
	if (value == null) return value;
	return {
		'spendCents': value.spendCents,
		'impressions': value.impressions,
		'clicks': value.clicks,
		'ctr': value.ctr,
		'avgCpcCents': value.avgCpcCents,
		'orders': value.orders,
		'revenueCents': value.revenueCents,
		'roas': value.roas,
		'catalogId': value.catalogId,
		'catalogName': value.catalogName,
		'catalogSlug': value.catalogSlug,
	};
}
